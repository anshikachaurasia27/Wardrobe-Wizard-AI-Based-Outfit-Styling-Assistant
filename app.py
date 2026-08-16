import os
from dotenv import load_dotenv

# Load environmental variables from .env
load_dotenv()

from flask import Flask, request, jsonify, render_template
import base64
import json
from io import BytesIO
from PIL import Image
from google import genai
from google.genai import types

app = Flask(__name__)

# Initialize Gemini Client
api_key = os.getenv("GEMINI_API_KEY")
client = None
if api_key and api_key not in ("your_gemini_api_key_here", "PASTE_YOUR_KEY_HERE"):
    client = genai.Client(api_key=api_key)

def optimize_image(image_bytes, max_size=800, quality=82):
    try:
        img = Image.open(BytesIO(image_bytes))

        if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
            bg = Image.new('RGB', img.size, (255, 255, 255))
            bg.paste(img, (0, 0), img.convert('RGBA'))
            img = bg
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        try:
            from PIL import ImageOps
            img = ImageOps.exif_transpose(img)
        except Exception:
            pass

        width, height = img.size

        if width > max_size or height > max_size:
            if width > height:
                new_width = max_size
                new_height = int(height * (max_size / width))
            else:
                new_height = max_size
                new_width = int(width * (max_size / height))
            img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)

        output_buffer = BytesIO()
        img.save(output_buffer, format="JPEG", quality=quality)
        optimized_bytes = output_buffer.getvalue()

        base64_str = base64.b64encode(optimized_bytes).decode('utf-8')
        return base64_str, img.size
    except Exception as e:
        raise ValueError(f"Failed to process image: {str(e)}")

def analyze_outfit_api(base64_image, occasion):
    global client
    if not client:
        api_key = os.getenv("GEMINI_API_KEY")
        if api_key and api_key not in ("your_gemini_api_key_here", "PASTE_YOUR_KEY_HERE"):
            client = genai.Client(api_key=api_key)
        else:
            return {
                "error": "Gemini API Key is not configured. Please set the GEMINI_API_KEY environment variable or configure it in the .env file."
            }

    system_prompt = (
        "You are an expert fashion stylist and AI wardrobe assistant.\n"
        "Analyze the provided image of clothing and evaluate its suitability for the user-specified occasion.\n"
        "You must return your output strictly in JSON format matching the schema below.\n"
        "Do not wrap the JSON response in any markdown code blocks (like ```json ... ```) or return any extra text. Just raw JSON.\n\n"
        "JSON SCHEMA:\n"
        "{\n"
        "  \"clothing_analysis\": {\n"
        "    \"type\": \"string (e.g., blazer, sundress, graphic tee, etc.)\",\n"
        "    \"color\": \"string (e.g., pastel yellow, navy blue, beige, etc.)\",\n"
        "    \"style\": \"string (e.g., streetwear, formal, minimalist, vintage, etc.)\"\n"
        "  },\n"
        "  \"match_assessment\": {\n"
        "    \"fit_level\": \"Excellent | Good | Fair | Poor\",\n"
        "    \"score\": 0-100 (integer representing suitability percentage),\n"
        "    \"reasoning\": \"string (2-3 sentences explaining why it fits or doesn't fit the occasion)\"\n"
        "  },\n"
        "  \"what_works\": [\n"
        "    \"string (what aspects of this clothing match the occasion well)\",\n"
        "    ...\n"
        "  ],\n"
        "  \"what_to_change\": [\n"
        "    \"string (what to swap, modify, or add, such as footwear, layers, or accessories to improve the look)\",\n"
        "    ...\n"
        "  ],\n"
        "  \"styling_tips\": [\n"
        "    \"string (creative styling advice, color pairings, or styling suggestions for this specific item)\",\n"
        "    ...\n"
        "  ]\n"
        "}"
    )

    user_prompt = f"Evaluate this clothing item for the following occasion: {occasion}."

    try:
        image_bytes = base64.b64decode(base64_image)

        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=[
                system_prompt,
                user_prompt,
                types.Part.from_bytes(data=image_bytes, mime_type="image/jpeg")
            ],
            config=types.GenerateContentConfig(
                temperature=0.7,
                max_output_tokens=800,
                response_mime_type="application/json"
            )
        )

        result_json = json.loads(response.text)
        return result_json

    except Exception as e:
        return {"error": f"Gemini API request failed: {str(e)}"}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided."}), 400

    image_file = request.files['image']
    occasion = request.form.get('occasion', 'Casual')

    if image_file.filename == '':
        return jsonify({"error": "No selected image file."}), 400

    try:
        image_bytes = image_file.read()

        base64_img, dimensions = optimize_image(image_bytes)

        result = analyze_outfit_api(base64_img, occasion)

        if "error" in result:
            return jsonify(result), 500

        original_kb = round(len(image_bytes) / 1024, 2)
        optimized_kb = round(len(base64.b64decode(base64_img)) / 1024, 2)
        savings = round(((original_kb - optimized_kb) / original_kb) * 100, 1) if original_kb > 0 else 0

        result["metadata"] = {
            "original_size_kb": original_kb,
            "optimized_size_kb": optimized_kb,
            "size_reduction_pct": max(0.0, savings),
            "dimensions": f"{dimensions[0]}x{dimensions[1]}px"
        }

        return jsonify(result)

    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
    except Exception as e:
        return jsonify({"error": f"Server processing error: {str(e)}"}), 500

if __name__ == '__main__':
    port = int(os.getenv("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
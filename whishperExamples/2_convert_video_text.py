import whisper
import json
import os
import subprocess


from pathlib import Path

# Optional: fix OpenMP issue (your earlier error)
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"


def extract_audio(video_path, audio_path="audio.wav"):
    """Extract audio using ffmpeg"""
    command = [
        "ffmpeg",
        "-i", video_path,
        "-ar", "16000",
        "-ac", "1",
        "-c:a", "pcm_s16le",
        audio_path,
        "-y"
    ]
    subprocess.run(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return audio_path


def format_time(seconds):
    """Convert seconds → SRT format"""
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int((seconds - int(seconds)) * 1000)

    return f"{hrs:02}:{mins:02}:{secs:02},{millis:03}"


def write_srt(segments, output_file="subtitles.srt"):
    """Generate SRT subtitles"""
    with open(output_file, "w", encoding="utf-8") as f:
        for i, seg in enumerate(segments, start=1):
            start = format_time(seg["start"])
            end = format_time(seg["end"])
            text = seg["text"].strip()

            f.write(f"{i}\n")
            f.write(f"{start} --> {end}\n")
            f.write(f"{text}\n\n")


def main(video_path, fname):
    print("🔊 Extracting audio...")
    audio_path = extract_audio(video_path, audio_path=f"{fname}_audio.wav")

    print("🧠 Loading Whisper model...")
    # model = whisper.load_model("base")  # options: tiny, base, small, medium, large
    model = whisper.load_model("base", download_root="C:/whisper_models")

    print("📝 Transcribing...")
    result = model.transcribe(audio_path, fp16=False)

    # Save plain text
    with open(f"{fname}_transcript.txt", "w", encoding="utf-8") as f:
        f.write(result["text"])

    # # Save JSON (with timestamps)
    # with open(f"{fname}_transcript.json", "w", encoding="utf-8") as f:
    #     json.dump(result, f, indent=4)

    # # Generate subtitles
    # write_srt(result["segments"])

    print("✅ Done!")
    print("Files generated:")
    print(f"{fname}_transcript.txt")
    # print("- transcript.json")
    # print("- subtitles.srt")


if __name__ == "__main__":
    video_file  = input("Enter video file path: ") # give your local mp4 file path here
    
    filepath = Path(video_file)
    
    # print(filepath.stem)
    main(video_file, filepath.stem)

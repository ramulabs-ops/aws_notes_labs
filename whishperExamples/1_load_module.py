import whisper

# 1. Load the model (Options: 'tiny', 'base', 'small', 'medium', 'large')
# 'base' is a good balance of speed and accuracy
model = whisper.load_model("base")

# model = whisper.load_model("base", download_root="D:/whisper_models")


print("Whisper working!")


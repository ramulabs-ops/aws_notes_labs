# Anaconda Commands

## Remove existing environment 
```bash
conda deactivate
conda remove --name <envname> --all
```

## Create New environment
```
conda create -n myenv python=3.10 -y
conda activate myenv
```

## Install python modules
```
conda install -c conda-forge <package_name>
conda install -c conda-forge jupyter

conda install -c conda-forge awscli boto3 beautifulsoup4 faker fastapi gradio jupyter jupyterlab  pydantic seaborn streamlit yt-dlp \
ffmpeg numpy ollama pandas matplotlib mysql-connector-python

conda install -c conda-forge awscli-local aws-lambda-powertools
conda install pytorch torchvision torchaudio cpuonly -c pytorch -y
conda install -c conda-forge openai-whisper

```


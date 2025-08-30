# main.py
from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline
import torch

# Initialize the FastAPI app
# Make sure this line is exactly 'app = FastAPI()'
app = FastAPI()

# Load the sentiment analysis model
# Use torch.device("cpu") if you don't have a GPU
device = 0 if torch.cuda.is_available() else -1
sentiment_analyzer = pipeline(
    "sentiment-analysis",
    model="ProsusAI/finbert",
    device=device
)

# Define the request body model
class SentimentRequest(BaseModel):
    text: str

# Define the root endpoint
@app.get("/")
def read_root():
    return {"message": "Financial Sentiment Analysis API is running"}

# Define the sentiment analysis endpoint
@app.post("/analyze")
def analyze_sentiment(request: SentimentRequest):
    results = sentiment_analyzer(request.text)
    return results[0]
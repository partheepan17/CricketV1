from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from datetime import datetime, timedelta
import random
import json

# Initialize FastAPI
app = FastAPI(title="CricketVerse API", version="1.0.0")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class Player(BaseModel):
    id: str
    name: str
    country: str
    role: str
    rating: float
    stock_price: float
    recent_form: List[int]
    stats: Dict[str, Any]

class Match(BaseModel):
    id: str
    team1: str
    team2: str
    date: str
    status: str
    score: Dict[str, Any]
    sentiment: Dict[str, float]

class WhatIfScenario(BaseModel):
    match_id: str
    changes: Dict[str, Any]
    original_result: str
    predicted_result: str
    confidence: float

# Mock Data Storage
players_db = [
    {
        "id": "player_1",
        "name": "Virat Kohli",
        "country": "India",
        "role": "Batsman",
        "rating": 95.5,
        "stock_price": 1850.75,
        "recent_form": [89, 45, 123, 67, 91],
        "stats": {"matches": 254, "runs": 12344, "average": 58.2, "strike_rate": 93.4}
    },
    {
        "id": "player_2", 
        "name": "Babar Azam",
        "country": "Pakistan",
        "role": "Batsman",
        "rating": 92.8,
        "stock_price": 1720.50,
        "recent_form": [76, 88, 45, 112, 89],
        "stats": {"matches": 189, "runs": 8934, "average": 56.8, "strike_rate": 88.9}
    },
    {
        "id": "player_3",
        "name": "Jasprit Bumrah", 
        "country": "India",
        "role": "Bowler",
        "rating": 94.2,
        "stock_price": 1680.25,
        "recent_form": [2, 4, 1, 3, 5],
        "stats": {"matches": 178, "wickets": 312, "average": 24.1, "economy": 6.2}
    }
]

matches_db = [
    {
        "id": "match_1",
        "team1": "India",
        "team2": "Pakistan", 
        "date": "2024-01-15",
        "status": "completed",
        "score": {"team1": "287/6", "team2": "245/9"},
        "sentiment": {"positive": 0.65, "negative": 0.20, "neutral": 0.15}
    },
    {
        "id": "match_2",
        "team1": "Australia",
        "team2": "England",
        "date": "2024-01-16", 
        "status": "live",
        "score": {"team1": "156/3", "team2": "0/0"},
        "sentiment": {"positive": 0.45, "negative": 0.35, "neutral": 0.20}
    }
]

# API Routes

@app.get("/")
async def root():
    return {"message": "Welcome to CricketVerse API"}

# 1. What If Scenario Simulator
@app.post("/api/what-if-simulate")
async def simulate_what_if(scenario: Dict[str, Any]):
    # Mock AI simulation logic
    original_result = "India won by 42 runs"
    
    # Simulate different outcomes based on changes
    changes = scenario.get("changes", {})
    confidence = random.uniform(0.7, 0.95)
    
    predictions = [
        "Pakistan wins by 15 runs",
        "India wins by 67 runs", 
        "Match tied, India wins in Super Over",
        "Pakistan wins by 3 wickets"
    ]
    
    predicted_result = random.choice(predictions)
    
    return {
        "original_result": original_result,
        "predicted_result": predicted_result,
        "confidence": confidence,
        "changes_applied": changes,
        "probability_chart": {
            "india_win": random.uniform(0.3, 0.7),
            "pakistan_win": random.uniform(0.2, 0.6),
            "tie": random.uniform(0.05, 0.15)
        }
    }

# 2. Underrated Player Predictor
@app.get("/api/underrated-players")
async def get_underrated_players():
    underrated = [
        {
            "id": "player_u1",
            "name": "Abhishek Sharma",
            "country": "India",
            "league": "IPL", 
            "future_star_index": 87,
            "key_stats": {"strike_rate": 145.6, "consistency": 76, "pressure_performance": 82},
            "prediction": "Likely to be picked in national team within 12 months"
        },
        {
            "id": "player_u2",
            "name": "Matthew Short",
            "country": "Australia",
            "league": "BBL",
            "future_star_index": 78,
            "key_stats": {"strike_rate": 138.2, "consistency": 71, "pressure_performance": 85},
            "prediction": "Strong IPL auction candidate"
        }
    ]
    return {"underrated_players": underrated}

# 3. Live Fan Sentiment Dashboard  
@app.get("/api/live-sentiment/{match_id}")
async def get_live_sentiment(match_id: str):
    # Simulate real-time sentiment with time series data
    sentiment_timeline = []
    for i in range(10):
        sentiment_timeline.append({
            "time": f"{14 + i}:00",
            "positive": random.uniform(0.4, 0.8),
            "negative": random.uniform(0.1, 0.4),
            "neutral": random.uniform(0.1, 0.3)
        })
    
    return {
        "match_id": match_id,
        "overall_sentiment": {
            "positive": random.uniform(0.4, 0.8),
            "negative": random.uniform(0.1, 0.4), 
            "neutral": random.uniform(0.1, 0.3)
        },
        "sentiment_timeline": sentiment_timeline,
        "trending_emotions": [
            {"emotion": "excited", "percentage": random.randint(25, 45)},
            {"emotion": "nervous", "percentage": random.randint(20, 35)},
            {"emotion": "hopeful", "percentage": random.randint(15, 30)},
            {"emotion": "frustrated", "percentage": random.randint(10, 20)}
        ],
        "fan_activity": {
            "total_mentions": random.randint(15000, 50000),
            "tweets_per_minute": random.randint(800, 2500),
            "posts_per_minute": random.randint(200, 800),
            "top_hashtags": [
                {"tag": "#CricketFever", "count": random.randint(5000, 15000)},
                {"tag": "#MatchDay", "count": random.randint(3000, 12000)},
                {"tag": "#Cricket", "count": random.randint(2000, 10000)},
                {"tag": "#IndVsPak", "count": random.randint(8000, 20000)}
            ]
        },
        "geo_buzz": {
            "most_active_city": random.choice(["Mumbai", "Delhi", "Bangalore", "Karachi", "Lahore", "Chennai"]),
            "country_sentiment": {
                "India": random.uniform(0.6, 0.9),
                "Pakistan": random.uniform(0.5, 0.8),
                "Australia": random.uniform(0.4, 0.7),
                "England": random.uniform(0.3, 0.6)
            },
            "city_activity": [
                {"city": "Mumbai", "mentions": random.randint(8000, 15000)},
                {"city": "Delhi", "mentions": random.randint(6000, 12000)},
                {"city": "Bangalore", "mentions": random.randint(5000, 10000)},
                {"city": "Karachi", "mentions": random.randint(4000, 9000)},
                {"city": "Lahore", "mentions": random.randint(3000, 8000)}
            ]
        },
        "live_comments": [
            {"user": "CricketFan_2024", "text": "What a fantastic shot! 🔥", "sentiment": "positive", "timestamp": "2 mins ago"},
            {"user": "SpinMaster", "text": "This bowling is absolutely brilliant!", "sentiment": "positive", "timestamp": "3 mins ago"},
            {"user": "SixHitter", "text": "Come on! Need more aggression", "sentiment": "neutral", "timestamp": "5 mins ago"},
            {"user": "CricketAnalyst", "text": "Strategic mistake by the captain", "sentiment": "negative", "timestamp": "7 mins ago"}
        ]
    }

# 4. Skills Progression Tracker
@app.post("/api/analyze-skills")
async def analyze_skills(video_data: Dict[str, Any]):
    # Mock AI analysis
    return {
        "overall_score": random.randint(65, 90),
        "areas_analyzed": {
            "batting_stance": {"score": random.randint(70, 95), "feedback": "Good balance, keep elbow up"},
            "footwork": {"score": random.randint(60, 85), "feedback": "Move feet earlier to the pitch"},
            "timing": {"score": random.randint(75, 90), "feedback": "Excellent timing on drives"}
        },
        "comparison_with_pro": "Your stance is 85% similar to Virat Kohli's technique",
        "improvement_tips": [
            "Practice more front foot drives",
            "Work on back foot shots", 
            "Improve running between wickets"
        ],
        "progress_badges": ["Consistent Player", "Power Hitter"]
    }

# 5. Interactive Fan Commentary
@app.get("/api/fan-commentary/{match_id}")
async def get_fan_commentary(match_id: str):
    comments = [
        {
            "id": "comment_1",
            "user": "CricketFan123",
            "text": "What a shot! Kohli is back in form! 🔥",
            "upvotes": 234,
            "timestamp": "2024-01-15T14:30:00Z",
            "language": "en"
        },
        {
            "id": "comment_2", 
            "user": "DesiCricketer",
            "text": "यह शॉट देखकर दिल खुश हो गया! ",
            "upvotes": 156,
            "timestamp": "2024-01-15T14:31:00Z", 
            "language": "hi"
        }
    ]
    return {"match_id": match_id, "comments": comments}

@app.post("/api/fan-commentary")
async def post_fan_commentary(comment: Dict[str, Any]):
    # Save commentary logic here
    return {
        "success": True,
        "comment_id": f"comment_{random.randint(1000, 9999)}",
        "message": "Commentary posted successfully!"
    }

# 6. Cricket Player Stock Market
@app.get("/api/player-stocks")
async def get_player_stocks():
    return {
        "trending_stocks": [
            {"player": "Virat Kohli", "price": 1850.75, "change": "+2.5%", "trend": "up"},
            {"player": "Babar Azam", "price": 1720.50, "change": "-1.2%", "trend": "down"},
            {"player": "Jasprit Bumrah", "price": 1680.25, "change": "+4.1%", "trend": "up"}
        ],
        "market_summary": {
            "total_players": 150,
            "market_cap": "₹2.5M virtual coins",
            "top_gainers": 12,
            "top_losers": 8
        }
    }

@app.post("/api/trade-player")
async def trade_player(trade: Dict[str, Any]):
    return {
        "success": True,
        "trade_id": f"trade_{random.randint(10000, 99999)}",
        "message": f"Successfully {trade.get('action', 'traded')} {trade.get('quantity', 1)} shares of {trade.get('player', 'Player')}",
        "new_balance": random.randint(5000, 25000)
    }

# 7. Historic Moments Explorer
@app.get("/api/search-history")
async def search_cricket_history(query: str = "Dhoni sixes"):
    historic_moments = [
        {
            "id": "moment_1",
            "title": "MS Dhoni's 2011 World Cup Winning Six",
            "description": "The captain finishes off in style! India wins the World Cup after 28 years",
            "date": "2011-04-02",
            "venue": "Wankhede Stadium, Mumbai",
            "tags": ["World Cup", "Final", "Dhoni", "Six"],
            "relevance_score": 98
        },
        {
            "id": "moment_2",
            "title": "Dhoni's Helicopter Shot Collection",
            "description": "Compilation of MS Dhoni's signature helicopter shots",
            "date": "2007-2019", 
            "venue": "Various",
            "tags": ["Dhoni", "Helicopter Shot", "Signature"],
            "relevance_score": 94
        }
    ]
    return {"query": query, "results": historic_moments}

# Additional utility endpoints
@app.get("/api/live-matches")
async def get_live_matches():
    return {"matches": matches_db}

@app.get("/api/players")
async def get_all_players():
    return {"players": players_db}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)

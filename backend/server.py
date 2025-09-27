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
    skill_type = video_data.get('skill_type', 'batting')
    
    if skill_type == 'batting':
        analysis = {
            "overall_score": random.randint(65, 90),
            "areas_analyzed": {
                "batting_stance": {
                    "score": random.randint(70, 95), 
                    "feedback": "Good balance and head position. Keep your elbow up for better shot selection.",
                    "improvement": "+5 points from last session"
                },
                "footwork": {
                    "score": random.randint(60, 85), 
                    "feedback": "Move your feet earlier to get to the pitch of the ball. Practice ladder drills.",
                    "improvement": "+3 points from last session"
                },
                "timing": {
                    "score": random.randint(75, 90), 
                    "feedback": "Excellent timing on front foot drives. Work on back foot timing.",
                    "improvement": "+7 points from last session"
                },
                "shot_selection": {
                    "score": random.randint(60, 80),
                    "feedback": "Good decision making on most deliveries. Avoid risky shots early in innings.",
                    "improvement": "+2 points from last session"
                }
            },
            "comparison_with_pro": {
                "player": "Virat Kohli",
                "similarity": 85,
                "strongest_match": "Front foot drives and balance",
                "key_differences": "Kohli's initial movement is quicker"
            },
            "improvement_tips": [
                "Practice shadow batting for 15 minutes daily",
                "Work on front foot drives against spin", 
                "Improve running between wickets with partner drills",
                "Focus on leaving balls outside off stump"
            ],
            "drills_recommended": [
                {"name": "Wall Ball Practice", "duration": "20 mins", "focus": "Hand-eye coordination"},
                {"name": "Cone Placement Drill", "duration": "15 mins", "focus": "Footwork"},
                {"name": "Throw Down Sessions", "duration": "30 mins", "focus": "Timing"}
            ]
        }
    else:  # bowling
        analysis = {
            "overall_score": random.randint(60, 85),
            "areas_analyzed": {
                "bowling_action": {
                    "score": random.randint(65, 90),
                    "feedback": "Smooth action with good rhythm. Keep your head steady through delivery.",
                    "improvement": "+4 points from last session"
                },
                "line_and_length": {
                    "score": random.randint(55, 80),
                    "feedback": "Good line control. Work on varying your length more effectively.",
                    "improvement": "+6 points from last session"
                },
                "pace_variation": {
                    "score": random.randint(50, 75),
                    "feedback": "Try to vary your pace more. Practice slower balls and yorkers.",
                    "improvement": "+2 points from last session"
                }
            },
            "comparison_with_pro": {
                "player": "Jasprit Bumrah",
                "similarity": 72,
                "strongest_match": "Unusual action and accuracy",
                "key_differences": "Bumrah's wrist position at release"
            },
            "improvement_tips": [
                "Practice target bowling for accuracy",
                "Work on slower ball variations",
                "Strengthen core for better stability",
                "Study video analysis of your action"
            ]
        }
    
    # Add progress tracking
    analysis["progress_badges"] = []
    if analysis["overall_score"] > 80:
        analysis["progress_badges"].append("Skilled Player")
    if analysis["areas_analyzed"][list(analysis["areas_analyzed"].keys())[0]]["score"] > 85:
        analysis["progress_badges"].append("Technical Excellence")
    
    analysis["session_summary"] = {
        "date": "2024-01-15",
        "duration": "45 minutes",
        "improvement_rate": "+5.2% overall",
        "next_session_focus": "Footwork and shot selection"
    }
    
    return analysis

@app.get("/api/my-progress")
async def get_user_progress():
    return {
        "user_stats": {
            "total_sessions": 24,
            "current_level": "Intermediate",
            "overall_improvement": 23.5,
            "skill_points": 1250,
            "rank": "Club Level Batsman"
        },
        "progress_timeline": [
            {"date": "2024-01-01", "overall_score": 65, "focus": "Basic Stance"},
            {"date": "2024-01-08", "overall_score": 68, "focus": "Footwork"},
            {"date": "2024-01-15", "overall_score": 73, "focus": "Shot Selection"},
            {"date": "2024-01-22", "overall_score": 76, "focus": "Timing"}
        ],
        "achievements": [
            {"badge": "First Century", "date": "2024-01-10", "description": "Scored first practice century"},
            {"badge": "Consistent Performer", "date": "2024-01-18", "description": "5 sessions with 75+ scores"},
            {"badge": "Technical Improver", "date": "2024-01-20", "description": "20% improvement in stance"}
        ],
        "upcoming_goals": [
            {"goal": "Reach Advanced Level", "progress": 65, "target_date": "2024-02-15"},
            {"goal": "Perfect Cover Drive", "progress": 78, "target_date": "2024-02-01"},
            {"goal": "Bowl Consistent Line", "progress": 45, "target_date": "2024-02-20"}
        ]
    }

# 5. Interactive Fan Commentary
@app.get("/api/fan-commentary/{match_id}")
async def get_fan_commentary(match_id: str):
    sample_comments = [
        {
            "id": "comment_1", "user": "CricketFan123", "avatar": "👨", 
            "text": "What a shot! Kohli is back in form! 🔥", "upvotes": 234, "downvotes": 12,
            "timestamp": "2024-01-15T14:30:00Z", "language": "en", "replies": 15,
            "user_level": "Expert Commentator", "badges": ["🏆", "⭐"]
        },
        {
            "id": "comment_2", "user": "DesiCricketer", "avatar": "👳‍♂️",
            "text": "यह शॉट देखकर दिल खुश हो गया! बहुत बढ़िया! 🙌", "upvotes": 156, "downvotes": 8,
            "timestamp": "2024-01-15T14:31:00Z", "language": "hi", "replies": 8,
            "user_level": "Rising Star", "badges": ["🔥"]
        },
        {
            "id": "comment_3", "user": "BowlingAnalyst", "avatar": "👩",
            "text": "The line and length has been exceptional today. Economics rate under 4!", "upvotes": 89, "downvotes": 3,
            "timestamp": "2024-01-15T14:32:00Z", "language": "en", "replies": 12,
            "user_level": "Tactical Genius", "badges": ["📊", "🎯"]
        },
        {
            "id": "comment_4", "user": "PakFanboy", "avatar": "🇵🇰",
            "text": "Babar's innings reminds me of classic Test cricket! Patience and class 👑", "upvotes": 203, "downvotes": 45,
            "timestamp": "2024-01-15T14:33:00Z", "language": "en", "replies": 28,
            "user_level": "Passionate Fan", "badges": ["❤️"]
        },
        {
            "id": "comment_5", "user": "SixHitter_Official", "avatar": "⚡",
            "text": "Need more aggressive batting! This is T20, not Test match 😤", "upvotes": 67, "downvotes": 89,
            "timestamp": "2024-01-15T14:34:00Z", "language": "en", "replies": 34,
            "user_level": "Controversial Voice", "badges": ["💥"]
        }
    ]
    
    # Add some real-time trending topics
    trending_topics = [
        {"topic": "#KohliClass", "mentions": 15420},
        {"topic": "#BabarMagic", "mentions": 12340},
        {"topic": "#BowlingMasterclass", "mentions": 8976},
        {"topic": "#CricketFever", "mentions": 25600}
    ]
    
    return {
        "match_id": match_id, 
        "comments": sample_comments,
        "trending_topics": trending_topics,
        "live_stats": {
            "total_comments": random.randint(5000, 15000),
            "comments_per_minute": random.randint(50, 200),
            "top_commentators": [
                {"user": "CricketGuru_2024", "comments_today": 45, "upvotes": 1250},
                {"user": "BoundaryExpert", "comments_today": 38, "upvotes": 980},
                {"user": "SpinDoctor", "comments_today": 32, "upvotes": 876}
            ]
        }
    }

@app.post("/api/fan-commentary")
async def post_fan_commentary(comment: Dict[str, Any]):
    comment_text = comment.get('text', '')
    user = comment.get('user', 'Anonymous')
    match_id = comment.get('match_id', 'match_1')
    
    # Simulate comment processing and moderation
    sentiment_score = random.uniform(0.2, 0.9)
    
    return {
        "success": True,
        "comment_id": f"comment_{random.randint(10000, 99999)}",
        "message": "Commentary posted successfully!",
        "comment_data": {
            "user": user,
            "text": comment_text,
            "match_id": match_id,
            "timestamp": "2024-01-15T14:35:00Z",
            "sentiment_score": sentiment_score,
            "estimated_reach": random.randint(100, 1000),
            "status": "published"
        }
    }

@app.post("/api/vote-comment")
async def vote_comment(vote_data: Dict[str, Any]):
    comment_id = vote_data.get('comment_id')
    vote_type = vote_data.get('vote_type', 'upvote')  # upvote or downvote
    
    return {
        "success": True,
        "comment_id": comment_id,
        "new_upvotes": random.randint(50, 300),
        "new_downvotes": random.randint(5, 50),
        "message": f"Comment {vote_type}d successfully!"
    }

# 6. Cricket Player Stock Market
@app.get("/api/player-stocks")
async def get_player_stocks():
    players_data = [
        {"id": "kohli", "name": "Virat Kohli", "price": 1850.75, "change": 2.5, "volume": 15420, "market_cap": "278M"},
        {"id": "babar", "name": "Babar Azam", "price": 1720.50, "change": -1.2, "volume": 12350, "market_cap": "258M"},
        {"id": "bumrah", "name": "Jasprit Bumrah", "price": 1680.25, "change": 4.1, "volume": 11200, "market_cap": "252M"},
        {"id": "root", "name": "Joe Root", "price": 1590.00, "change": 1.8, "volume": 9800, "market_cap": "238M"},
        {"id": "smith", "name": "Steve Smith", "price": 1520.30, "change": -0.9, "volume": 8900, "market_cap": "228M"},
        {"id": "williamson", "name": "Kane Williamson", "price": 1480.60, "change": 3.2, "volume": 7600, "market_cap": "222M"}
    ]
    
    # Generate price history for charts
    for player in players_data:
        player["price_history"] = []
        base_price = player["price"]
        for i in range(7):  # Last 7 days
            variation = random.uniform(-0.1, 0.1)  # ±10% variation
            price = base_price * (1 + variation)
            player["price_history"].append({
                "day": f"Day {i+1}",
                "price": round(price, 2)
            })
    
    return {
        "all_players": players_data,
        "trending_stocks": players_data[:3],
        "top_gainers": [p for p in players_data if p["change"] > 0][:5],
        "top_losers": [p for p in players_data if p["change"] < 0][:5],
        "market_summary": {
            "total_players": 150,
            "market_cap": "₹2.5B virtual coins",
            "total_volume": sum(p["volume"] for p in players_data),
            "active_traders": random.randint(5000, 15000)
        }
    }

@app.get("/api/player-stocks/{player_id}")
async def get_player_detail(player_id: str):
    # Mock detailed player data
    return {
        "id": player_id,
        "name": "Virat Kohli",
        "current_price": 1850.75,
        "day_change": 2.5,
        "week_change": 8.2,
        "month_change": 15.6,
        "volume_today": 15420,
        "market_cap": "278M coins",
        "recent_performance": [
            {"match": "vs Pakistan", "score": "89*", "impact": "+5.2%"},
            {"match": "vs Australia", "score": "76", "impact": "+2.1%"},
            {"match": "vs England", "score": "45", "impact": "-1.8%"}
        ],
        "price_predictions": {
            "next_week": {"trend": "bullish", "confidence": 78, "predicted_price": 1920},
            "next_month": {"trend": "bullish", "confidence": 65, "predicted_price": 2050}
        }
    }

@app.post("/api/trade-player")
async def trade_player(trade: Dict[str, Any]):
    player_name = trade.get('player', 'Player')
    action = trade.get('action', 'buy')
    quantity = trade.get('quantity', 1)
    price = trade.get('price', 1500.00)
    
    total_cost = quantity * price
    
    return {
        "success": True,
        "trade_id": f"TXN_{random.randint(100000, 999999)}",
        "message": f"Successfully {action} {quantity} shares of {player_name}",
        "trade_details": {
            "player": player_name,
            "action": action,
            "quantity": quantity,
            "price_per_share": price,
            "total_amount": total_cost,
            "timestamp": "2024-01-15T14:30:00Z"
        },
        "portfolio_update": {
            "new_balance": random.randint(5000, 25000),
            "total_portfolio_value": random.randint(50000, 150000),
            "day_pl": random.uniform(-500, 1500)
        }
    }

@app.get("/api/my-portfolio")
async def get_user_portfolio():
    return {
        "total_value": 87500,
        "available_balance": 15230,
        "day_change": 4.2,
        "total_return": 12.8,
        "holdings": [
            {"player": "Virat Kohli", "shares": 15, "avg_price": 1780, "current_price": 1850.75, "pl": 1061.25},
            {"player": "Jasprit Bumrah", "shares": 20, "avg_price": 1620, "current_price": 1680.25, "pl": 1205.00},
            {"player": "Babar Azam", "shares": 10, "avg_price": 1750, "current_price": 1720.50, "pl": -295.00}
        ],
        "recent_trades": [
            {"date": "2024-01-15", "player": "Virat Kohli", "action": "buy", "shares": 5, "price": 1850.75},
            {"date": "2024-01-14", "player": "Joe Root", "action": "sell", "shares": 8, "price": 1590.00}
        ]
    }

# 7. Historic Moments Explorer
@app.get("/api/search-history")
async def search_cricket_history(query: str = "Dhoni sixes"):
    # Enhanced historic moments database
    all_moments = [
        {
            "id": "moment_1", "title": "MS Dhoni's 2011 World Cup Winning Six",
            "description": "The captain finishes off in style! India wins the World Cup after 28 years with a massive six over long-on",
            "date": "2011-04-02", "venue": "Wankhede Stadium, Mumbai",
            "teams": ["India", "Sri Lanka"], "match_type": "World Cup Final",
            "tags": ["World Cup", "Final", "Dhoni", "Six", "Winning Shot"],
            "relevance_score": 98, "video_duration": "2:45",
            "key_stats": {"runs": 91, "balls": 79, "sixes": 2, "fours": 8},
            "commentary": "Dhoni finishes off in style! India lift the World Cup after 28 years!"
        },
        {
            "id": "moment_2", "title": "Kapil Dev's 1983 World Cup Catch",
            "description": "Running backwards, Kapil takes the catch of a lifetime to dismiss Viv Richards",
            "date": "1983-06-25", "venue": "Lord's, London",
            "teams": ["India", "West Indies"], "match_type": "World Cup Final",
            "tags": ["World Cup", "Catch", "Kapil Dev", "Viv Richards", "Historic"],
            "relevance_score": 96, "video_duration": "1:30",
            "key_stats": {"distance_covered": "20 yards", "speed": "high", "difficulty": "10/10"},
            "commentary": "Kapil Dev takes the catch! What a moment in cricket history!"
        },
        {
            "id": "moment_3", "title": "Sachin's Desert Storm Innings",
            "description": "Sachin's magical 143 against Australia in Sharjah during sandstorm",
            "date": "1998-04-22", "venue": "Sharjah Cricket Stadium",
            "teams": ["India", "Australia"], "match_type": "Coca-Cola Cup",
            "tags": ["Sachin", "Desert Storm", "143", "Sharjah", "Masterclass"],
            "relevance_score": 95, "video_duration": "8:15",
            "key_stats": {"runs": 143, "balls": 131, "sixes": 5, "fours": 9},
            "commentary": "Sachin is playing like a man possessed in this sandstorm!"
        },
        {
            "id": "moment_4", "title": "Dhoni's Helicopter Shot Compilation",
            "description": "MS Dhoni's signature helicopter shots throughout his career",
            "date": "2007-2019", "venue": "Various",
            "teams": ["India"], "match_type": "Various",
            "tags": ["Dhoni", "Helicopter Shot", "Signature", "Innovation"],
            "relevance_score": 94, "video_duration": "5:20",
            "key_stats": {"total_shots": 156, "success_rate": "87%", "avg_distance": "85m"},
            "commentary": "The helicopter shot - Dhoni's gift to cricket!"
        },
        {
            "id": "moment_5", "title": "Kohli's 183 vs Pakistan",
            "description": "Virat Kohli's highest ODI score in a chase against Pakistan in Asia Cup",
            "date": "2012-03-18", "venue": "Sher-e-Bangla Stadium, Dhaka",
            "teams": ["India", "Pakistan"], "match_type": "Asia Cup",
            "tags": ["Kohli", "183", "Pakistan", "Chase", "Asia Cup"],
            "relevance_score": 92, "video_duration": "12:30",
            "key_stats": {"runs": 183, "balls": 148, "sixes": 1, "fours": 26},
            "commentary": "Kohli is in the form of his life! What a knock this is!"
        }
    ]
    
    # Simple search algorithm (in real app, would use AI/ML)
    query_lower = query.lower()
    filtered_moments = []
    
    for moment in all_moments:
        score = 0
        # Check title
        if any(word in moment["title"].lower() for word in query_lower.split()):
            score += 40
        # Check tags
        if any(word in " ".join(moment["tags"]).lower() for word in query_lower.split()):
            score += 30
        # Check description
        if any(word in moment["description"].lower() for word in query_lower.split()):
            score += 20
        # Check teams
        if any(word in " ".join(moment["teams"]).lower() for word in query_lower.split()):
            score += 10
            
        if score > 0:
            moment_copy = moment.copy()
            moment_copy["search_relevance"] = score
            filtered_moments.append(moment_copy)
    
    # Sort by relevance
    filtered_moments.sort(key=lambda x: x["search_relevance"], reverse=True)
    
    return {
        "query": query,
        "results": filtered_moments[:10],
        "total_found": len(filtered_moments),
        "search_suggestions": [
            "Dhoni winning sixes",
            "Sachin centuries", 
            "Kapil Dev catches",
            "Kohli chase masterclass",
            "World Cup finals"
        ],
        "popular_searches": [
            {"term": "MS Dhoni helicopter shot", "count": 15420},
            {"term": "Sachin 200", "count": 12340}, 
            {"term": "Kapil Dev catch 1983", "count": 9876},
            {"term": "Kohli 183 vs Pakistan", "count": 8765}
        ]
    }

@app.get("/api/moment/{moment_id}")
async def get_moment_details(moment_id: str):
    # Detailed moment information
    return {
        "id": moment_id,
        "title": "MS Dhoni's 2011 World Cup Winning Six",
        "full_description": "With India needing 4 runs to win their second World Cup, MS Dhoni stepped up to face Nuwan Kulasekara. The entire nation held its breath as Dhoni swung his bat, sending the ball sailing over long-on for a maximum. The roar at Wankhede Stadium was deafening as India lifted the World Cup after 28 years.",
        "detailed_stats": {
            "match_situation": "India needed 4 runs off 11 balls",
            "bowler": "Nuwan Kulasekara",
            "shot_type": "Lofted drive over long-on",
            "distance": "102 meters",
            "ball_speed": "78 mph",
            "impact": "Match-winning shot"
        },
        "related_moments": [
            {"id": "moment_2", "title": "Kapil's Catch 1983"},
            {"id": "moment_3", "title": "Sachin's Desert Storm"}
        ],
        "trivia": [
            "This was Dhoni's second six of the innings",
            "India hadn't won a World Cup since 1983",
            "The shot was hit at 11:09 PM local time",
            "It was Dhoni's 16th six in the tournament"
        ]
    }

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

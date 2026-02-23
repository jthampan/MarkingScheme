from fastapi import FastAPI, Request
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class MarkingSchemeItem(BaseModel):
    point: str
    marks: float

class ScoreRequest(BaseModel):
    question: str
    marking_scheme: List[MarkingSchemeItem]
    additional_points: Optional[List[MarkingSchemeItem]] = None
    student_response: str

class ScoreBreakdown(BaseModel):
    point: str
    matched: bool
    marks_awarded: float

class ScoreResponse(BaseModel):
    breakdown: List[ScoreBreakdown]
    total_score: float

@app.post("/score", response_model=ScoreResponse)
def score_answer(req: ScoreRequest):
    # Simple keyword matching for demo
    response = req.student_response.lower()
    breakdown = []
    total = 0.0
    for item in req.marking_scheme:
        matched = item.point.lower() in response
        marks = item.marks if matched else 0.0
        breakdown.append(ScoreBreakdown(point=item.point, matched=matched, marks_awarded=marks))
        total += marks
    if req.additional_points:
        for item in req.additional_points:
            matched = item.point.lower() in response
            marks = item.marks if matched else 0.0
            breakdown.append(ScoreBreakdown(point=item.point + " (Additional)", matched=matched, marks_awarded=marks))
            total += marks
    return ScoreResponse(breakdown=breakdown, total_score=total)

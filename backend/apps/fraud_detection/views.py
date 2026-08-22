"""
API Views for Real-time ML Fraud Scoring.
"""

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
import uuid
from .models import FraudAssessmentLog
from .serializers import EvaluateFraudRequestSerializer, FraudAssessmentLogSerializer
from .ml_engine import evaluate_fraud_risk


class EvaluateFraudRiskView(APIView):
    """
    Evaluates fraud risk score under sub-2ms latency for payment authorization.
    """
    def post(self, request):
        serializer = EvaluateFraudRequestSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        data = serializer.validated_data
        result = evaluate_fraud_risk(
            email=data['email'],
            security_code=data.get('securityCode', ''),
            card_number=data.get('cardNumber', ''),
            amount_eur=data['amountEUR']
        )

        assessment_id = f"FRD-{uuid.uuid4().hex[:8].upper()}"
        FraudAssessmentLog.objects.create(
            assessment_id=assessment_id,
            buyer_email=data['email'],
            score=result['score'],
            status=result['status'],
            model_name=result['modelName'],
            factors=result['factors'],
            inference_latency_ms=result['inferenceLatencyMs']
        )

        return Response({
            'assessmentId': assessment_id,
            **result
        }, status=status.HTTP_200_OK)

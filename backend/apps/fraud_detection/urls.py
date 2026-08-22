from django.urls import path
from .views import EvaluateFraudRiskView

app_name = 'fraud_detection'

urlpatterns = [
    path('evaluate/', EvaluateFraudRiskView.as_view(), name='evaluate-fraud'),
]

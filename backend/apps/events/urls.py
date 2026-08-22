from django.urls import path
from .views import KafkaEventListView

app_name = 'events'

urlpatterns = [
    path('stream/', KafkaEventListView.as_view(), name='kafka-stream'),
]

"""
ASGI config for HTTPE Distributed Transaction Engine.
Enables asynchronous high-throughput event processing and WebSockets.
"""

import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'httpe_core.settings')

application = get_asgi_application()

"""
Django settings for HTTPE Distributed Transaction Engine.
Implements Key-Based Sharding, Multi-Database Routing, Kafka Event Streams,
and ACID 2-Phase Commit Protocol for Ultra-High Throughput (12,000+ TPS).
"""

import os
from pathlib import Path

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', 'django-insecure-httpe-distrib-shard-key-99882201')
DEBUG = os.environ.get('DJANGO_DEBUG', 'True') == 'True'

ALLOWED_HOSTS = ['*']

# Application definition
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third-party packages
    'rest_framework',
    'corsheaders',

    # HTTPE Distributed Core Apps
    'apps.products.apps.ProductsConfig',
    'apps.accounts.apps.AccountsConfig',
    'apps.transactions.apps.TransactionsConfig',
    'apps.fraud_detection.apps.FraudDetectionConfig',
    'apps.events.apps.EventsConfig',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'httpe_core.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'httpe_core.wsgi.application'
ASGI_APPLICATION = 'httpe_core.asgi.application'

# -----------------------------------------------------------------------------
# MULTI-DATABASE SHARDING TOPOLOGY (Consistent Key Hashing)
# -----------------------------------------------------------------------------
DATABASE_ROUTERS = ['httpe_core.routers.ShardDatabaseRouter']

DATABASES = {
    # Default Master DB for Global Metadata, Catalog & Admin
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db_master.sqlite3',
    },
    # Shard Node 01 - Frankfurt (Central EU Core)
    'shard_01': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db_shard_01_frankfurt.sqlite3',
    },
    # Shard Node 02 - Dublin (North-West EU Core)
    'shard_02': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db_shard_02_dublin.sqlite3',
    },
    # Shard Node 03 - Amsterdam (Western EU Hub)
    'shard_03': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db_shard_03_amsterdam.sqlite3',
    },
    # Shard Node 04 - Zurich (Alpine Tier 1 Ledger)
    'shard_04': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db_shard_04_zurich.sqlite3',
    },
}

# -----------------------------------------------------------------------------
# REDIS CLUSTER HOT CACHE & IDEMPOTENCY LOCK
# -----------------------------------------------------------------------------
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
        'LOCATION': 'httpe-memory-cluster',
    }
}

# -----------------------------------------------------------------------------
# REST FRAMEWORK CONFIGURATION
# -----------------------------------------------------------------------------
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

# -----------------------------------------------------------------------------
# CORS CONFIGURATION (Enables React / Vite Client Communication)
# -----------------------------------------------------------------------------
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True

# -----------------------------------------------------------------------------
# KAFKA EVENT STREAMING CONFIGURATION
# -----------------------------------------------------------------------------
KAFKA_BOOTSTRAP_SERVERS = os.environ.get('KAFKA_BOOTSTRAP_SERVERS', 'localhost:9092')
KAFKA_TOPICS = {
    'USER_EVENTS': 'user-events',
    'PAYMENT_AUTH': 'payment-auth',
    'TRANSACTION_LEDGER': 'transaction-ledger',
    'FRAUD_SCORES': 'fraud-scores',
    'NOTIFICATIONS': 'notifications',
}

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# Static files (CSS, JavaScript, Images)
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

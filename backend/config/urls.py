from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Authentication
    path('api/', include('staff.urls')),

    # Portfolio APIs
    path('api/', include('portfolio.urls')),
]
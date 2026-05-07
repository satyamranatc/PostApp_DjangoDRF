from django.urls import path,include

urlpatterns = [
    path('api/post/', include('Post.urls')),
]
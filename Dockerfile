# Use the lightweight Alpine version of Nginx
FROM nginx:alpine

# Copy all website files from your current folder into Nginx's web root
COPY . /usr/share/nginx/html

# Document that the container listens on port 80
EXPOSE 80
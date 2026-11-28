# Source-to-Pay Cockpit demo as a container for PMI's Kubernetes or OpenShift platform.
# Build from the kit's top folder:  docker build -f container/Dockerfile -t s2p-cockpit-demo:1.1 .
# Use PMI's approved NGINX base image instead, if it has one. The image runs as a non-root user on port 8080.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY container/default.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
EXPOSE 8080

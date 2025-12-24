#!/usr/bin/env python3
"""
Servidor web CodeMaster - VERSIÓN COMPLETA FUNCIONAL
"""

from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse
import os
import mimetypes
import re

PORT = 8000
HOST = 'localhost'
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

class CodeMasterHandler(BaseHTTPRequestHandler):
    
    def do_GET(self):
        path = urlparse(self.path).path
        
        # Debug
        print(f" GET: {path}")
        
        # Rutas HTML
        html_pages = {
            '/': 'index.html',
            '/inicio': 'index.html',
            '/sobre-mi': 'about.html',
            '/lenguajes': 'languages.html',
            '/contacto': 'contact.html',
            '/mensajes': 'messages.html',
        }
        
        if path in html_pages:
            self.serve_html_page(html_pages[path])
        elif path.startswith('/static/'):
            self.serve_static_file(path[1:])  # Remove leading '/'
        else:
            self.send_error(404, f"Página no encontrada: {path}")
    
    def serve_html_page(self, page_name):
        """Sirve una página HTML procesando la plantilla"""
        try:
            # 1. Leer base.html
            base_path = os.path.join(BASE_DIR, 'templates', 'base.html')
            with open(base_path, 'r', encoding='utf-8') as f:
                base_html = f.read()
            
            # 2. Leer página específica
            page_path = os.path.join(BASE_DIR, 'templates', page_name)
            with open(page_path, 'r', encoding='utf-8') as f:
                page_html = f.read()
            
            # 3. Procesar plantilla (versión simple)
            final_html = self.process_template(base_html, page_html, page_name)
            
            # 4. Servir
            self.send_response(200)
            self.send_header('Content-type', 'text/html; charset=utf-8')
            self.end_headers()
            self.wfile.write(final_html.encode('utf-8'))
            
            print(f" Página servida: {page_name}")
            
        except Exception as e:
            print(f" Error sirviendo {page_name}: {str(e)}")
            self.send_error(500, f"Error interno: {str(e)}")
    
    def process_template(self, base_html, page_html, page_name):
        """Procesa la plantilla base con el contenido de la página"""
        
        # Extraer título
        title = "CodeMaster"
        title_match = re.search(r'\{% block title %\}(.*?)\{% endblock %\}', page_html, re.DOTALL)
        if title_match:
            title = title_match.group(1).strip()
        
        # Extraer CSS extra
        extra_css = ""
        css_match = re.search(r'\{% block extra_css %\}(.*?)\{% endblock %\}', page_html, re.DOTALL)
        if css_match:
            extra_css_content = css_match.group(1).strip()
            # Si es un link, mantenerlo; si es style, extraer contenido
            if '<link' in extra_css_content:
                extra_css = extra_css_content
            elif '<style>' in extra_css_content:
                # Extraer solo el contenido entre <style> tags
                style_match = re.search(r'<style[^>]*>(.*?)</style>', extra_css_content, re.DOTALL)
                if style_match:
                    extra_css = f"<style>\n{style_match.group(1).strip()}\n</style>"
                else:
                    extra_css = f"<style>\n{extra_css_content}\n</style>"
        
        # Extraer contenido principal
        content = ""
        content_match = re.search(r'\{% block content %\}(.*?)\{% endblock %\}', page_html, re.DOTALL)
        if content_match:
            content = content_match.group(1).strip()
        
        # Extraer JS extra
        extra_js = ""
        js_match = re.search(r'\{% block extra_js %\}(.*?)\{% endblock %\}', page_html, re.DOTALL)
        if js_match:
            extra_js_content = js_match.group(1).strip()
            if '<script' in extra_js_content:
                extra_js = extra_js_content
            else:
                extra_js = f"<script>\n{extra_js_content}\n</script>"
        
        # Reemplazar en base.html
        result = base_html
        
        # Título
        result = result.replace('{% block title %}', title)
        
        # CSS extra
        if '{% block extra_css %}' in result:
            result = result.replace('{% block extra_css %}', extra_css or '')
        
        # Contenido
        if '{% block content %}' in result:
            result = result.replace('{% block content %}', content)
        
        # JS extra
        if '{% block extra_js %}' in result:
            result = result.replace('{% block extra_js %}', extra_js or '')
        
        # Limpiar tags residuales
        result = re.sub(r'\{\%.*?\%\}', '', result)
        result = re.sub(r'\{\{.*?\}\}', '', result)
        
        # Añadir estilos de página específica si faltan
        if page_name == 'index.html' and not extra_css:
            # Cargar index.css si existe
            css_file = os.path.join(BASE_DIR, 'static', 'css', 'index.css')
            if os.path.exists(css_file):
                with open(css_file, 'r', encoding='utf-8') as f:
                    css_content = f.read()
                # Insertar antes de </head>
                result = result.replace('</head>', f'<style>\n{css_content}\n</style>\n</head>')
        
        return result
    
    def serve_static_file(self, filepath):
        """Sirve archivos estáticos (CSS, JS, imágenes)"""
        try:
            full_path = os.path.join(BASE_DIR, filepath)
            
            if not os.path.exists(full_path):
                print(f" Archivo no encontrado: {filepath}")
                self.send_error(404)
                return
            
            # Tipo MIME
            mime_type, _ = mimetypes.guess_type(full_path)
            if not mime_type:
                mime_type = 'application/octet-stream'
            
            with open(full_path, 'rb') as f:
                content = f.read()
            
            self.send_response(200)
            self.send_header('Content-type', mime_type)
            self.send_header('Content-Length', str(len(content)))
            self.end_headers()
            self.wfile.write(content)
            
            print(f" Archivo estático: {filepath}")
            
        except Exception as e:
            print(f" Error estático: {str(e)}")
            self.send_error(500)

def main():
    print("=" * 60)
    print(" CODEMASTER SERVER - VERSIÓN COMPLETA")
    print("=" * 60)
    print(f" Directorio: {BASE_DIR}")
    print(f" URL: http://{HOST}:{PORT}")
    print("=" * 60)
    
    try:
        server = HTTPServer((HOST, PORT), CodeMasterHandler)
        print(" Servidor iniciado. Presiona Ctrl+C para detener.")
        print("=" * 60)
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n Servidor detenido")
    except Exception as e:
        print(f"\n Error: {e}")

if __name__ == '__main__':
    main()
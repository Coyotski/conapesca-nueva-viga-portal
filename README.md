# 🌊 CONAPESCA Oficina Nueva Viga - Portal Digital

Portal web oficial de la Comisión Nacional de Acuacultura y Pesca (CONAPESCA) - Oficina Regional Nueva Viga. Sistema digital para la regulación y gestión pesquera en el mercado de mariscos más grande de Latinoamérica.

## 🌐 **Página Web en Vivo**

### 🚀 **Acceso Directo al Portal:**
**➡️ [https://coyotski.github.io/conapesca-nueva-viga-portal/](https://coyotski.github.io/conapesca-nueva-viga-portal/)**

[![Página Live](https://img.shields.io/badge/Página_Live-Acceder_Ahora-success?style=for-the-badge&logo=internet-explorer)](https://coyotski.github.io/conapesca-nueva-viga-portal/)

### 🔗 **Enlaces Directos a Herramientas:**
- 🗺️ **[Mapa Interactivo](https://coyotski.github.io/conapesca-nueva-viga-portal/mapa/mapa-interactivo.html)** - Ubicaciones de bodegas del mercado
- 🐟 **[Sistema de Vedas](https://coyotski.github.io/conapesca-nueva-viga-portal/vedas/consulta-vedas.html)** - Consulta vedas pesqueras oficiales
- 📖 **[Directorio de Comercializadores](https://coyotski.github.io/conapesca-nueva-viga-portal/directorio/)** - Registro oficial de comerciantes

---

![Tecnologías](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white)
![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-green?style=flat)

## 📋 Descripción

Este portal unifica tres herramientas principales:

- **🗺️ Mapa Interactivo**: Exploración satelital del mercado con ubicaciones de bodegas
- **🐟 Sistema de Vedas**: Consulta de vedas pesqueras vigentes en México
- **📖 Directorio Completo**: Base de datos de comerciantes y bodegas

## 🚀 Características Principales

### 🎯 Portal Unificado
- **Navegación coherente** entre todas las herramientas
- **Diseño responsive** optimizado para todos los dispositivos
- **Estilo visual consistente** con paleta de colores marinos
- **Rendimiento optimizado** con carga rápida

### 🗺️ Mapa Interactivo
- Vista satelital y de calles del Mercado de la Nueva Viga
- Marcadores interactivos con información de bodegas
- Búsqueda de comerciantes por nombre y producto
- Popups informativos con datos de contacto

### 🐟 Sistema de Vedas Pesqueras
- Consulta por tipo de veda (temporal/permanente)
- Búsqueda por fecha específica o rango de fechas
- Búsqueda por especie (nombre común o científico)
- Exportación a PDF y Excel con gráficos estadísticos
- Análisis visual con Chart.js

### 📖 Directorio de Bodegas
- Base de datos completa de comerciantes
- Búsqueda avanzada y filtros
- Vista adaptable (tabla/lista según dispositivo)
- Paginación eficiente
- Estadísticas en tiempo real

## 🏗️ Estructura del Proyecto

```
oficina-pesca-nueva-viga/
├── index.html                    # Landing page principal
├── assets/
│   ├── css/
│   │   └── main.css             # Estilos unificados
│   └── js/
│       └── main.js              # JavaScript principal
├── mapa/
│   ├── mapa-interactivo.html    # Mapa interactivo del mercado
│   ├── script.js                # Lógica del mapa
│   ├── bodegascsv.csv          # Datos de bodegas
│   └── export.geojson          # Datos geográficos
├── vedas/
│   ├── consulta-vedas.html      # Sistema de consulta de vedas
│   └── vedas.csv               # Datos de vedas pesqueras
├── directorio/
│   ├── index.html               # Directorio de bodegas
│   └── script.js               # Lógica del directorio
└── README.md                    # Este archivo
```

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos y animaciones
- **JavaScript ES6+** - Interactividad y lógica
- **Bootstrap 5.3.2** - Framework CSS responsivo

### Librerías y APIs
- **Leaflet.js** - Mapas interactivos
- **Chart.js** - Gráficos estadísticos
- **Font Awesome 6** - Iconografía
- **jsPDF** - Generación de PDFs
- **SheetJS** - Exportación a Excel

### Fuentes
- **Inter** - Tipografía principal
- **Poppins** - Títulos y encabezados

## 🚦 Instalación y Uso

### Prerrequisitos
- Servidor web local (Live Server, Apache, Nginx)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

### Instalación Rápida

1. **Descargar el proyecto**
   ```bash
   git clone https://github.com/Coyotski/oficina-pesca-nueva-viga.git
   cd oficina-pesca-nueva-viga
   ```

2. **Servir con Live Server (VS Code)**
   - Instalar extensión "Live Server"
   - Clic derecho en `index.html` → "Open with Live Server"

3. **Alternativamente con Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Abrir en navegador
   # http://localhost:8000
   ```

4. **Con Node.js**
   ```bash
   npx serve .
   ```

### Acceso

#### 🌐 **Página Web en Vivo (Recomendado)**
- **🏠 Portal Principal**: https://coyotski.github.io/conapesca-nueva-viga-portal/
- **🗺️ Mapa Interactivo**: https://coyotski.github.io/conapesca-nueva-viga-portal/mapa/mapa-interactivo.html
- **🐟 Sistema de Vedas**: https://coyotski.github.io/conapesca-nueva-viga-portal/vedas/consulta-vedas.html
- **📖 Directorio**: https://coyotski.github.io/conapesca-nueva-viga-portal/directorio/

#### 💻 **Desarrollo Local**
- **Portal Principal**: `http://localhost:8000`
- **Mapa Interactivo**: `http://localhost:8000/mapa/mapa-interactivo.html`
- **Sistema de Vedas**: `http://localhost:8000/vedas/consulta-vedas.html`
- **Directorio**: `http://localhost:8000/directorio/`

## 📊 Datos y Configuración

### Archivos de Datos
- `mapa/bodegascsv.csv` - Base de datos de bodegas comerciales
- `mapa/export.geojson` - Coordenadas geográficas del mercado
- `vedas/vedas.csv` - Información de vedas pesqueras

### Formato CSV de Bodegas
```csv
NOMBRE,RAZÓN SOCIAL,ANDEN Y NÚMERO DE BODEGA,TELÉFONO,CORREO ELECTRÓNICO,PRODUCTO,OBSERVACIONES
"Mariscos El Golfo","Comercializadora El Golfo S.A.","Andén 12, Bodega 145","55-1234-5678","contacto@elgolfo.com","Camarón, Pulpo, Jaiba","Especialista en mariscos frescos"
```

### Formato CSV de Vedas
```csv
ESPECIE,NOMBRE CIENTIFICO,ZONA,PERIODO
"Atún aleta azul","Thunnus orientalis","Pacífico Norte","15 de abril al 15 de agosto"
```

## 🎨 Personalización

### Colores del Sistema
```css
:root {
    --primary-sea: #2E8B57;        /* Verde mar principal */
    --secondary-turquoise: #20B2AA; /* Turquesa secundario */
    --accent-blue: #1E90FF;         /* Azul de acento */
}
```

### Configuración de Mapa
- **Centro por defecto**: Mercado de la Nueva Viga
- **Zoom inicial**: 18
- **Capas**: Satelital y OpenStreetMap
- **Marcadores**: Personalizados por tipo de bodega

## 🔧 Funcionalidades Avanzadas

### Sistema de Navegación
- **Navegación unificada** entre todas las páginas
- **Breadcrumbs automáticos** para orientación
- **Enlaces activos** que se resaltan según la página actual

### Responsive Design
- **Mobile First**: Diseñado primero para móviles
- **Breakpoints**: Adaptable a todos los tamaños de pantalla
- **Navegación colapsible** en dispositivos pequeños

### Optimizaciones de Rendimiento
- **Lazy loading** de imágenes y mapas
- **Minificación** de archivos CSS/JS en producción
- **Cache de datos** para mejor experiencia de usuario

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos
- 📱 **Móviles**: iOS 12+, Android 8+
- 📟 **Tablets**: iPad OS 13+, Android tablets
- 💻 **Escritorio**: Windows 10+, macOS 10.14+, Linux

## 🤝 Contribuciones

### Cómo Contribuir
1. **Fork** el repositorio
2. **Crear rama** para nueva funcionalidad (`git checkout -b feature/nueva-funcion`)
3. **Commit** cambios (`git commit -m 'Agregar nueva función'`)
4. **Push** a la rama (`git push origin feature/nueva-funcion`)
5. **Crear Pull Request**

### Guías de Desarrollo
- Seguir convenciones de **JavaScript ES6+**
- Usar **Bootstrap classes** en lugar de CSS personalizado cuando sea posible
- **Documentar** funciones complejas
- **Probar** en diferentes dispositivos y navegadores

## 📞 Información de Contacto

### CONAPESCA Oficina Regional Nueva Viga
- **📍 Dirección**: Mercado de Mariscos La Nueva Viga, Eje 6 Sur 560, Área Federal Central de Abastos, Alc. Iztapalapa, 09040, CDMX
- **📞 Teléfono**: (55) 3871-1000 ext. 59220
- **🕐 Horarios**: Lunes a Viernes, 8:00 AM - 3:00 PM
- **📧 Email**: cesar.cedillo@conapesca.gob.mx
- **🌐 CONAPESCA Nacional**: https://www.gob.mx/conapesca

### Desarrollo y Soporte Técnico
- **👨‍💻 Desarrollador**: César
- **📧 Email Técnico**: crciq2010@gmail.com
- **🐛 Reportar Issues**: [GitHub Issues](https://github.com/Coyotski/conapesca-nueva-viga-portal/issues)
- **📁 Código Fuente**: [GitHub Repository](https://github.com/Coyotski/conapesca-nueva-viga-portal)
- **🌐 Página Web**: [Portal en Vivo](https://coyotski.github.io/conapesca-nueva-viga-portal/)

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT**. Ver el archivo `LICENSE` para más detalles.

## 🏆 Agradecimientos

- **CONAPESCA Nacional** por el marco regulatorio y supervisión
- **Oficina Regional Nueva Viga** por proporcionar los datos y requerimientos
- **Mercado de la Nueva Viga** por facilitar el acceso y la información
- **Comunidad de desarrolladores** de Leaflet.js, Chart.js y Bootstrap

## 📈 Roadmap

### Versión Actual (v1.0)
- ✅ Portal unificado con navegación coherente
- ✅ Mapa interactivo con datos de bodegas
- ✅ Sistema de consulta de vedas pesqueras
- ✅ Directorio completo con búsqueda avanzada
- ✅ Exportación a PDF y Excel
- ✅ Diseño responsive completo

### Próximas Versiones
- 🔄 **v1.1**: Integración con APIs gubernamentales
- 🔄 **v1.2**: Sistema de notificaciones en tiempo real
- 🔄 **v1.3**: App móvil nativa (PWA)
- 🔄 **v1.4**: Dashboard administrativo
- 🔄 **v1.5**: Integración con redes sociales

## 📊 Estadísticas del Proyecto

- **📁 Archivos**: 15+ archivos principales
- **📝 Líneas de código**: 3000+ líneas
- **🗺️ Bodegas mapeadas**: 150+
- **🐟 Especies en base**: 50+
- **📱 Dispositivos soportados**: 100%

---

## 🌟 ¡Dale una estrella si este proyecto te fue útil!

**Portal Oficial de CONAPESCA - Oficina Regional Nueva Viga** - Regulación y gestión pesquera digital en el mercado de mariscos más grande de Latinoamérica 🐟🦐🦀
// JavaScript para el Directorio de Bodegas
class DirectorioBodegas {
    constructor() {
        this.bodegas = [];
        this.bodegasFiltradas = [];
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.totalPages = 1;
        
        this.init();
    }
    
    async init() {
        console.log('Inicializando Directorio de Bodegas...');
        
        // Mostrar estado de carga
        this.showLoadingState(true);
        
        try {
            // Cargar datos desde el CSV del mapa
            await this.cargarBodegas();
            
            // Configurar event listeners
            this.setupEventListeners();
            
            // Renderizar datos iniciales
            this.aplicarFiltros();
            
            // Actualizar estadísticas
            this.actualizarEstadisticas();
            
            console.log(`Directorio inicializado: ${this.bodegas.length} bodegas cargadas`);
            
        } catch (error) {
            console.error('Error al cargar directorio:', error);
            this.showEmptyState(true, 'Error al cargar los datos del directorio');
        } finally {
            this.showLoadingState(false);
        }
    }
    
    async cargarBodegas() {
        try {
            // Intentar cargar desde el CSV del mapa
            const response = await fetch('../mapa/bodegascsv.csv');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const csvText = await response.text();
            this.bodegas = this.procesarCSV(csvText);
            this.bodegasFiltradas = [...this.bodegas];
            
            // Generar opciones de filtro
            this.generarOpcionesFiltro();
            
        } catch (error) {
            console.error('Error cargando CSV:', error);
            
            // Datos de ejemplo como fallback
            this.bodegas = this.getDatosEjemplo();
            this.bodegasFiltradas = [...this.bodegas];
            this.generarOpcionesFiltro();
        }
    }
    
    procesarCSV(csvText) {
        const lines = csvText.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        
        const datos = [];
        for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() === '') continue;
            
            // Procesamiento más robusto de CSV con comillas
            const values = this.parseCSVLine(lines[i]);
            const row = {};
            
            headers.forEach((header, index) => {
                row[header] = values[index] ? values[index].trim().replace(/"/g, '') : '';
            });
            
            datos.push(row);
        }
        
        return datos;
    }
    
    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }
        
        result.push(current);
        return result;
    }
    
    getDatosEjemplo() {
        return [
            {
                'NOMBRE': 'Mariscos El Golfo',
                'RAZÓN SOCIAL': 'Comercializadora El Golfo S.A. de C.V.',
                'ANDEN Y NÚMERO DE BODEGA': 'Andén 12, Bodega 145',
                'TELÉFONO': '55-1234-5678',
                'CORREO ELECTRÓNICO': 'contacto@elgolfo.com',
                'PRODUCTO': 'Camarón, Pulpo, Jaiba',
                'OBSERVACIONES': 'Especialista en mariscos frescos del Golfo de México'
            },
            {
                'NOMBRE': 'Pescados La Costa',
                'RAZÓN SOCIAL': 'Distribuidora La Costa',
                'ANDEN Y NÚMERO DE BODEGA': 'Andén 8, Bodega 089',
                'TELÉFONO': '55-9876-5432',
                'CORREO ELECTRÓNICO': 'ventas@lacosta.mx',
                'PRODUCTO': 'Pescado blanco, Mojarra, Robalo',
                'OBSERVACIONES': 'Pescados frescos y congelados'
            },
            {
                'NOMBRE': 'Marisquería Don Juan',
                'RAZÓN SOCIAL': 'Juan Pérez García',
                'ANDEN Y NÚMERO DE BODEGA': 'Andén 15, Bodega 201',
                'TELÉFONO': '55-5555-1234',
                'CORREO ELECTRÓNICO': '',
                'PRODUCTO': 'Langosta, Abulón, Caracol',
                'OBSERVACIONES': 'Mariscos de alta calidad, venta al mayoreo'
            }
        ];
    }
    
    generarOpcionesFiltro() {
        const productos = new Set();
        
        this.bodegas.forEach(bodega => {
            if (bodega['PRODUCTO']) {
                const productosArray = bodega['PRODUCTO'].split(',');
                productosArray.forEach(producto => {
                    productos.add(producto.trim());
                });
            }
        });
        
        const filterSelect = document.getElementById('filterTipo');
        
        // Limpiar opciones existentes (excepto "Todos")
        while (filterSelect.children.length > 1) {
            filterSelect.removeChild(filterSelect.lastChild);
        }
        
        // Agregar opciones de productos
        Array.from(productos).sort().forEach(producto => {
            const option = document.createElement('option');
            option.value = producto;
            option.textContent = producto;
            filterSelect.appendChild(option);
        });
    }
    
    setupEventListeners() {
        // Búsqueda en tiempo real
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => {
            this.currentPage = 1;
            this.aplicarFiltros();
        });
        
        // Filtro por tipo de producto
        const filterTipo = document.getElementById('filterTipo');
        filterTipo.addEventListener('change', () => {
            this.currentPage = 1;
            this.aplicarFiltros();
        });
        
        // Detectar cambio de tamaño de pantalla para responsive
        window.addEventListener('resize', () => {
            this.renderizar();
        });
    }
    
    aplicarFiltros() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const filterTipo = document.getElementById('filterTipo').value;
        
        this.bodegasFiltradas = this.bodegas.filter(bodega => {
            // Filtro de búsqueda
            const nombre = (bodega['NOMBRE'] || '').toLowerCase();
            const razonSocial = (bodega['RAZÓN SOCIAL'] || '').toLowerCase();
            const ubicacion = (bodega['ANDEN Y NÚMERO DE BODEGA'] || '').toLowerCase();
            const producto = (bodega['PRODUCTO'] || '').toLowerCase();
            const observaciones = (bodega['OBSERVACIONES'] || '').toLowerCase();
            
            const matchesSearch = !searchTerm || 
                nombre.includes(searchTerm) ||
                razonSocial.includes(searchTerm) ||
                ubicacion.includes(searchTerm) ||
                producto.includes(searchTerm) ||
                observaciones.includes(searchTerm);
            
            // Filtro por tipo de producto
            const matchesFilter = filterTipo === 'all' || 
                (bodega['PRODUCTO'] && bodega['PRODUCTO'].toLowerCase().includes(filterTipo.toLowerCase()));
            
            return matchesSearch && matchesFilter;
        });
        
        // Calcular paginación
        this.totalPages = Math.ceil(this.bodegasFiltradas.length / this.itemsPerPage);
        if (this.currentPage > this.totalPages) {
            this.currentPage = 1;
        }
        
        this.renderizar();
        this.renderizarPaginacion();
        this.actualizarContadorResultados();
    }
    
    renderizar() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedData = this.bodegasFiltradas.slice(startIndex, endIndex);
        
        // Renderizar tabla (escritorio)
        this.renderizarTabla(paginatedData);
        
        // Renderizar lista (móvil)
        this.renderizarLista(paginatedData);
        
        // Mostrar/ocultar estado vacío
        this.showEmptyState(this.bodegasFiltradas.length === 0);
    }
    
    renderizarTabla(datos) {
        const tbody = document.getElementById('localesTableBody');
        tbody.innerHTML = '';
        
        datos.forEach(bodega => {
            const row = document.createElement('tr');
            
            // Nombre / Razón Social
            const nombreMostrar = bodega['NOMBRE'] || bodega['RAZÓN SOCIAL'] || 'Sin nombre';
            const razonSecundaria = bodega['NOMBRE'] && bodega['RAZÓN SOCIAL'] && bodega['NOMBRE'] !== bodega['RAZÓN SOCIAL'] ? bodega['RAZÓN SOCIAL'] : '';
            
            row.innerHTML = `
                <td>
                    <div class="fw-semibold">${nombreMostrar}</div>
                    ${razonSecundaria ? `<div class="text-muted small">${razonSecundaria}</div>` : ''}
                </td>
                <td>
                    <span class="text-muted">${bodega['ANDEN Y NÚMERO DE BODEGA'] || 'No especificado'}</span>
                </td>
                <td>
                    <span class="badge bg-primary bg-opacity-10 text-primary">${bodega['PRODUCTO'] || 'No especificado'}</span>
                </td>
                <td>
                    ${this.generarContactoHTML(bodega)}
                </td>
                <td>
                    <small class="text-muted">${bodega['OBSERVACIONES'] || 'Sin observaciones'}</small>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }
    
    renderizarLista(datos) {
        const listView = document.getElementById('listView');
        listView.innerHTML = '';
        
        datos.forEach(bodega => {
            const nombreMostrar = bodega['NOMBRE'] || bodega['RAZÓN SOCIAL'] || 'Sin nombre';
            
            const card = document.createElement('div');
            card.className = 'border-bottom p-3';
            
            card.innerHTML = `
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <h6 class="mb-0 fw-semibold">${nombreMostrar}</h6>
                    <span class="badge bg-warning text-dark">${bodega['PRODUCTO'] || 'Sin especificar'}</span>
                </div>
                <div class="row g-2 text-muted small">
                    <div class="col-12">
                        <i class="fas fa-map-marker-alt me-2"></i>
                        ${bodega['ANDEN Y NÚMERO DE BODEGA'] || 'Ubicación no especificada'}
                    </div>
                    ${bodega['TELÉFONO'] ? `
                        <div class="col-12">
                            <i class="fas fa-phone me-2"></i>
                            <a href="tel:${bodega['TELÉFONO']}" class="text-decoration-none">${bodega['TELÉFONO']}</a>
                        </div>
                    ` : ''}
                    ${bodega['CORREO ELECTRÓNICO'] ? `
                        <div class="col-12">
                            <i class="fas fa-envelope me-2"></i>
                            <a href="mailto:${bodega['CORREO ELECTRÓNICO']}" class="text-decoration-none">${bodega['CORREO ELECTRÓNICO']}</a>
                        </div>
                    ` : ''}
                    ${bodega['OBSERVACIONES'] ? `
                        <div class="col-12 mt-2">
                            <i class="fas fa-info-circle me-2"></i>
                            ${bodega['OBSERVACIONES']}
                        </div>
                    ` : ''}
                </div>
            `;
            
            listView.appendChild(card);
        });
    }
    
    generarContactoHTML(bodega) {
        const telefono = bodega['TELÉFONO'];
        const email = bodega['CORREO ELECTRÓNICO'];
        
        let html = '<div class="d-flex flex-column gap-1">';
        
        if (telefono) {
            html += `
                <a href="tel:${telefono}" class="text-decoration-none text-success">
                    <i class="fas fa-phone me-1"></i>
                    <small>${telefono}</small>
                </a>
            `;
        }
        
        if (email) {
            html += `
                <a href="mailto:${email}" class="text-decoration-none text-info">
                    <i class="fas fa-envelope me-1"></i>
                    <small class="text-truncate" style="max-width: 150px;">${email}</small>
                </a>
            `;
        }
        
        if (!telefono && !email) {
            html += '<small class="text-muted">Sin contacto</small>';
        }
        
        html += '</div>';
        return html;
    }
    
    renderizarPaginacion() {
        const pagination = document.getElementById('pagination');
        pagination.innerHTML = '';
        
        if (this.totalPages <= 1) {
            return;
        }
        
        // Botón anterior
        const prevButton = document.createElement('li');
        prevButton.className = `page-item ${this.currentPage === 1 ? 'disabled' : ''}`;
        prevButton.innerHTML = `
            <a class="page-link" href="#" onclick="directorio.cambiarPagina(${this.currentPage - 1})">
                <i class="fas fa-chevron-left"></i>
            </a>
        `;
        pagination.appendChild(prevButton);
        
        // Páginas
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(this.totalPages, startPage + 4);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageButton = document.createElement('li');
            pageButton.className = `page-item ${i === this.currentPage ? 'active' : ''}`;
            pageButton.innerHTML = `
                <a class="page-link" href="#" onclick="directorio.cambiarPagina(${i})">${i}</a>
            `;
            pagination.appendChild(pageButton);
        }
        
        // Botón siguiente
        const nextButton = document.createElement('li');
        nextButton.className = `page-item ${this.currentPage === this.totalPages ? 'disabled' : ''}`;
        nextButton.innerHTML = `
            <a class="page-link" href="#" onclick="directorio.cambiarPagina(${this.currentPage + 1})">
                <i class="fas fa-chevron-right"></i>
            </a>
        `;
        pagination.appendChild(nextButton);
    }
    
    cambiarPagina(page) {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
            this.renderizar();
            this.renderizarPaginacion();
            this.actualizarContadorResultados();
            
            // Scroll al inicio de la tabla
            document.getElementById('localesTable').scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    actualizarContadorResultados() {
        const resultCount = document.getElementById('resultCount');
        const paginationInfo = document.getElementById('paginationInfo');
        
        const total = this.bodegasFiltradas.length;
        const startIndex = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endIndex = Math.min(startIndex + this.itemsPerPage - 1, total);
        
        resultCount.textContent = `${total} registro${total !== 1 ? 's' : ''}`;
        
        if (total > 0) {
            paginationInfo.textContent = `Mostrando ${startIndex}-${endIndex} de ${total} registros`;
        } else {
            paginationInfo.textContent = 'No hay registros para mostrar';
        }
    }
    
    actualizarEstadisticas() {
        const totalBodegas = this.bodegas.length;
        const productos = new Set();
        let conContacto = 0;
        
        this.bodegas.forEach(bodega => {
            // Contar tipos de producto únicos
            if (bodega['PRODUCTO']) {
                const productosArray = bodega['PRODUCTO'].split(',');
                productosArray.forEach(producto => {
                    productos.add(producto.trim());
                });
            }
            
            // Contar bodegas con información de contacto
            if (bodega['TELÉFONO'] || bodega['CORREO ELECTRÓNICO']) {
                conContacto++;
            }
        });
        
        // Actualizar elementos del DOM con animación
        this.animateCounter(document.getElementById('totalBodegas'), totalBodegas);
        this.animateCounter(document.getElementById('tiposProducto'), productos.size);
        this.animateCounter(document.getElementById('conContacto'), conContacto);
        
        document.getElementById('ultimaActualizacion').textContent = 'Hoy';
    }
    
    animateCounter(element, targetValue) {
        const startValue = 0;
        const duration = 1500;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeProgress);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = targetValue;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    showLoadingState(show) {
        const loadingState = document.getElementById('loadingState');
        const mainContent = document.querySelector('.card');
        
        if (show) {
            loadingState.classList.remove('d-none');
            if (mainContent) mainContent.style.opacity = '0.5';
        } else {
            loadingState.classList.add('d-none');
            if (mainContent) mainContent.style.opacity = '1';
        }
    }
    
    showEmptyState(show, message = 'No se encontraron resultados') {
        const emptyState = document.getElementById('emptyState');
        const mainTable = document.getElementById('localesTable').closest('.card');
        
        if (show && this.bodegas.length > 0) {
            // Solo mostrar empty state para filtros, no para errores de carga
            emptyState.classList.remove('d-none');
            mainTable.style.opacity = '0.3';
            emptyState.querySelector('h4').textContent = message;
        } else {
            emptyState.classList.add('d-none');
            mainTable.style.opacity = '1';
        }
    }
}

// Funciones globales
function limpiarFiltros() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterTipo').value = 'all';
    directorio.currentPage = 1;
    directorio.aplicarFiltros();
    
    // Mostrar notificación
    if (window.UIUtils) {
        UIUtils.showToast('Filtros limpiados exitosamente', 'success', 2000);
    }
}

function exportarDatos(formato) {
    if (!directorio.bodegasFiltradas.length) {
        if (window.UIUtils) {
            UIUtils.showToast('No hay datos para exportar', 'warning');
        }
        return;
    }
    
    if (formato === 'excel') {
        exportarExcel();
    } else if (formato === 'pdf') {
        exportarPDF();
    }
}

function exportarExcel() {
    // Implementar exportación a Excel usando SheetJS
    const wb = XLSX.utils.book_new();
    
    const data = [
        ['Nombre', 'Razón Social', 'Ubicación', 'Teléfono', 'Email', 'Productos', 'Observaciones']
    ];
    
    directorio.bodegasFiltradas.forEach(bodega => {
        data.push([
            bodega['NOMBRE'] || '',
            bodega['RAZÓN SOCIAL'] || '',
            bodega['ANDEN Y NÚMERO DE BODEGA'] || '',
            bodega['TELÉFONO'] || '',
            bodega['CORREO ELECTRÓNICO'] || '',
            bodega['PRODUCTO'] || '',
            bodega['OBSERVACIONES'] || ''
        ]);
    });
    
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Ajustar anchos de columna
    ws['!cols'] = [
        { width: 20 }, // Nombre
        { width: 25 }, // Razón Social
        { width: 25 }, // Ubicación
        { width: 15 }, // Teléfono
        { width: 25 }, // Email
        { width: 30 }, // Productos
        { width: 40 }  // Observaciones
    ];
    
    XLSX.utils.book_append_sheet(wb, ws, 'Directorio de Bodegas');
    XLSX.writeFile(wb, `directorio_bodegas_${new Date().toISOString().slice(0, 10)}.xlsx`);
    
    if (window.UIUtils) {
        UIUtils.showToast('Archivo Excel exportado exitosamente', 'success');
    }
}

function exportarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(16);
    doc.text('DIRECTORIO DE BODEGAS - MERCADO NUEVA VIGA', 105, 20, { align: 'center' });
    
    // Información del reporte
    doc.setFontSize(10);
    doc.text(`Fecha del reporte: ${new Date().toLocaleString('es-ES')}`, 20, 35);
    doc.text(`Total de registros: ${directorio.bodegasFiltradas.length}`, 20, 42);
    
    // Contenido
    let y = 55;
    doc.setFontSize(9);
    
    directorio.bodegasFiltradas.forEach((bodega, index) => {
        if (y > 270) { // Nueva página
            doc.addPage();
            y = 20;
        }
        
        const nombre = bodega['NOMBRE'] || bodega['RAZÓN SOCIAL'] || 'Sin nombre';
        
        doc.setFont(undefined, 'bold');
        doc.text(`${index + 1}. ${nombre}`, 20, y);
        y += 7;
        
        doc.setFont(undefined, 'normal');
        if (bodega['ANDEN Y NÚMERO DE BODEGA']) {
            doc.text(`Ubicación: ${bodega['ANDEN Y NÚMERO DE BODEGA']}`, 25, y);
            y += 6;
        }
        
        if (bodega['PRODUCTO']) {
            doc.text(`Productos: ${bodega['PRODUCTO']}`, 25, y);
            y += 6;
        }
        
        if (bodega['TELÉFONO']) {
            doc.text(`Teléfono: ${bodega['TELÉFONO']}`, 25, y);
            y += 6;
        }
        
        if (bodega['CORREO ELECTRÓNICO']) {
            doc.text(`Email: ${bodega['CORREO ELECTRÓNICO']}`, 25, y);
            y += 6;
        }
        
        y += 5; // Espacio entre registros
    });
    
    doc.save(`directorio_bodegas_${new Date().toISOString().slice(0, 10)}.pdf`);
    
    if (window.UIUtils) {
        UIUtils.showToast('Archivo PDF exportado exitosamente', 'success');
    }
}

// Inicializar directorio cuando el DOM esté listo
let directorio;

document.addEventListener('DOMContentLoaded', function() {
    directorio = new DirectorioBodegas();
});

// Exportar para uso global
window.DirectorioBodegas = DirectorioBodegas;
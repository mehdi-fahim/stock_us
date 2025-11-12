const { useState, useEffect } = React;

// API Service
const API_BASE = '/api';

const apiService = {
    async get(endpoint) {
        const response = await fetch(`${API_BASE}${endpoint}`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Erreur lors de la requête');
        }
        const data = await response.json();
        return data;
    },

    async post(endpoint, body) {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Erreur lors de la requête');
        }
        const data = await response.json();
        return data;
    },

    async put(endpoint, body) {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Erreur lors de la requête');
        }
        const data = await response.json();
        return data;
    },

    async delete(endpoint) {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.errors ? errorData.errors.join(', ') : 'Erreur lors de la requête');
        }
        const data = await response.json();
        return data;
    }
};

// Composant Modal
function Modal({ show, onClose, title, children }) {
    if (!show) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    };

    React.useEffect(() => {
        if (show) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [show]);

    return (
        <>
            {/* Backdrop */}
            <div 
                className="modal-backdrop fade show"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    zIndex: 1040
                }}
                onClick={handleBackdropClick}
            ></div>
            
            {/* Modal */}
            <div 
                className="modal fade show" 
                style={{ 
                    display: 'block',
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 1050
                }} 
                tabIndex="-1"
            >
                <div className="modal-dialog" style={{ margin: '1.75rem auto' }}>
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{title}</h5>
                            <button 
                                type="button" 
                                className="btn-close" 
                                onClick={onClose}
                                style={{ cursor: 'pointer' }}
                            ></button>
                        </div>
                        <div className="modal-body">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Composant Formulaire Produit
function ProductForm({ product, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        name: product?.name || '',
        reference: product?.reference || '',
        quantity: product?.quantity || 0,
        alertThreshold: product?.alertThreshold || 0,
        category: product?.category || '',
        unitPrice: product?.unitPrice || null
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Nom du produit *</label>
                <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Référence *</label>
                <input
                    type="text"
                    className="form-control"
                    value={formData.reference}
                    onChange={(e) => setFormData({...formData, reference: e.target.value})}
                    required
                />
            </div>
            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label className="form-label">Quantité actuelle</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.quantity}
                            onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                            min="0"
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label className="form-label">Seuil d'alerte</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.alertThreshold}
                            onChange={(e) => setFormData({...formData, alertThreshold: parseInt(e.target.value) || 0})}
                            min="0"
                        />
                    </div>
                </div>
            </div>
            <div className="mb-3">
                <label className="form-label">Catégorie</label>
                <input
                    type="text"
                    className="form-control"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                />
            </div>
            <div className="mb-3">
                <label htmlFor="unitPrice" className="form-label">Prix unitaire (€)</label>
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    id="unitPrice"
                    value={formData.unitPrice || ''}
                    onChange={(e) => setFormData({...formData, unitPrice: parseFloat(e.target.value) || null})}
                    placeholder="0.00"
                />
            </div>
            <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                    {product ? 'Modifier' : 'Créer'}
                </button>
            </div>
        </form>
    );
}

// Composant Formulaire Mouvement
function MovementForm({ products, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        productId: '',
        type: 'in',
        quantity: 1,
        comment: '',
        unitPrice: null
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Produit *</label>
                <select
                    className="form-select"
                    value={formData.productId}
                    onChange={(e) => setFormData({...formData, productId: e.target.value})}
                    required
                >
                    <option value="">Sélectionner un produit</option>
                    {products.map(product => (
                        <option key={product.id} value={product.id}>
                            {product.name} ({product.reference}) - Stock: {product.quantity}
                        </option>
                    ))}
                </select>
            </div>
            <div className="mb-3">
                <label className="form-label">Type de mouvement *</label>
                <select
                    className="form-select"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    required
                >
                    <option value="in">Entrée de stock</option>
                    <option value="out">Sortie de stock</option>
                </select>
            </div>
            <div className="mb-3">
                <label className="form-label">Quantité *</label>
                <input
                    type="number"
                    className="form-control"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                    min="1"
                    required
                />
            </div>
            <div className="mb-3">
                <label htmlFor="comment" className="form-label">Commentaire (optionnel)</label>
                <textarea
                    className="form-control"
                    id="comment"
                    value={formData.comment || ''}
                    onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    rows="3"
                    placeholder="Détails sur ce mouvement..."
                />
            </div>
            <div className="mb-3">
                <label htmlFor="unitPrice" className="form-label">Prix unitaire (€)</label>
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    id="unitPrice"
                    value={formData.unitPrice || products.find(p => p.id === formData.productId)?.unitPrice || ''}
                    onChange={(e) => setFormData({...formData, unitPrice: parseFloat(e.target.value) || null})}
                    placeholder="0.00"
                />
                <small className="text-muted">Laissez vide pour utiliser le prix du produit</small>
            </div>
            <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                    Enregistrer
                </button>
            </div>
        </form>
    );
}

// Composant Liste des Produits
function ProductList({ products, onEdit, onDelete, onAddMovement, onViewMovements }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [orderBy, setOrderBy] = useState('name');
    const [showLowStockOnly, setShowLowStockOnly] = useState(false);

    const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

    const filteredProducts = products
        .filter(product => {
            const matchesSearch = 
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesCategory = !selectedCategory || product.category === selectedCategory;
            const matchesLowStock = !showLowStockOnly || product.isLowStock;
            
            return matchesSearch && matchesCategory && matchesLowStock;
        })
        .sort((a, b) => {
            if (orderBy === 'stock') {
                return a.quantity - b.quantity;
            }
            if (orderBy === 'name') {
                return a.name.localeCompare(b.name);
            }
            if (orderBy === 'reference') {
                return a.reference.localeCompare(b.reference);
            }
            return a.name.localeCompare(b.name);
        });

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Produits</h2>
                    <p className="text-muted mb-0">Gérez votre inventaire de produits</p>
                </div>
                <button className="btn btn-primary" onClick={() => onEdit()}>
                    <i className="fas fa-plus me-2"></i> Nouveau produit
                </button>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="row mb-3">
                        <div className="col-md-4">
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="fas fa-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Rechercher un produit..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-2">
                            <select
                                className="form-select"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">Toutes les catégories</option>
                                {categories.map(category => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <select
                                className="form-select"
                                value={orderBy}
                                onChange={(e) => setOrderBy(e.target.value)}
                            >
                                <option value="name">Trier par nom</option>
                                <option value="reference">Trier par référence</option>
                                <option value="stock">Trier par stock</option>
                            </select>
                        </div>
                        <div className="col-md-2">
                            <div className="form-check">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="lowStockOnly"
                                    checked={showLowStockOnly}
                                    onChange={(e) => setShowLowStockOnly(e.target.checked)}
                                />
                                <label className="form-check-label" htmlFor="lowStockOnly">
                                    Stock bas uniquement
                                </label>
                            </div>
                        </div>
                        <div className="col-md-2">
                            <span className="badge bg-primary">
                                {filteredProducts.length} produit(s)
                            </span>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="table-light">
                                <tr>
                                    <th>Nom</th>
                                    <th>Référence</th>
                                    <th>Catégorie</th>
                                    <th>Stock</th>
                                    <th>Seuil</th>
                                    <th>Prix unitaire</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map(product => (
                                    <tr key={product.id} className={product.isLowStock ? 'table-danger' : ''}>
                                        <td>
                                            <div 
                                                className="d-flex align-items-center"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => onViewMovements(product)}
                                                title="Cliquer pour voir les mouvements"
                                            >
                                                <div className="me-3">
                                                    <i className="fas fa-box text-primary"></i>
                                                </div>
                                                <div>
                                                    <strong>{product.name}</strong>
                                                    {product.isLowStock && (
                                                        <span className="badge bg-danger ms-2">Stock bas</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <code className="text-muted">{product.reference}</code>
                                        </td>
                                        <td>
                                            {product.category ? (
                                                <span className="badge bg-light text-dark">{product.category}</span>
                                            ) : (
                                                <span className="text-muted">-</span>
                                            )}
                                        </td>
                                        <td>
                                            <span className={`fw-bold ${product.isLowStock ? 'text-danger' : 'text-success'}`}>
                                                {product.quantity}
                                            </span>
                                        </td>
                                        <td>{product.alertThreshold}</td>
                                        <td>
                                            {product.unitPrice !== null ? (
                                                <span className="badge bg-info">{product.unitPrice.toFixed(2)} €</span>
                                            ) : (
                                                <span className="text-muted">-</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="btn-group btn-group-sm">
                                                <button
                                                    className="btn btn-outline-primary"
                                                    onClick={() => onEdit(product)}
                                                    title="Modifier"
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button
                                                    className="btn btn-outline-success"
                                                    onClick={() => onAddMovement(product)}
                                                    title="Ajouter un mouvement"
                                                >
                                                    <i className="fas fa-plus"></i>
                                                </button>
                                                <button
                                                    className="btn btn-outline-info"
                                                    onClick={() => onViewMovements(product)}
                                                    title="Voir les mouvements"
                                                >
                                                    <i className="fas fa-history"></i>
                                                </button>
                                                <button
                                                    className="btn btn-outline-danger"
                                                    onClick={() => onDelete(product)}
                                                    title="Supprimer"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Composant Mouvements d'un Produit
function ProductMovements({ product, movements, onBack }) {
    const productMovements = movements
        .filter(m => m.product.id === product.id)
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Trier par date croissante (plus ancien en premier)
    
    // Calculer les statistiques
    const totalIn = productMovements.filter(m => m.type === 'in').reduce((sum, m) => sum + m.quantity, 0);
    const totalOut = productMovements.filter(m => m.type === 'out').reduce((sum, m) => sum + m.quantity, 0);
    const netChange = totalIn - totalOut;
    const currentStock = product.quantity;
    
    // Créer un mouvement virtuel pour le stock initial si aucun mouvement n'existe
    const allMovements = productMovements.length === 0 ? [
        {
            id: 'initial',
            type: 'in',
            quantity: product.quantity,
            createdAt: product.createdAt,
            comment: 'Stock initial',
            product: product
        }
    ] : productMovements;
    
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <button 
                        className="btn btn-outline-secondary me-3"
                        onClick={onBack}
                    >
                        <i className="fas fa-arrow-left me-2"></i>
                        Retour
                    </button>
                    <h2 className="mb-1 d-inline">Mouvements - {product.name}</h2>
                    <p className="text-muted mb-0">Historique des mouvements pour ce produit</p>
                </div>
                <div className="d-flex align-items-center">
                    <div className="me-4">
                        <span className="badge bg-primary me-2">
                            <i className="fas fa-box me-1"></i>
                            {product.reference}
                        </span>
                        <span className={`badge ${product.isLowStock ? 'bg-danger' : 'bg-success'}`}>
                            <i className="fas fa-cubes me-1"></i>
                            Stock: {product.quantity}
                        </span>
                    </div>
                </div>
            </div>

            {/* Résumé de l'évolution du stock */}
            <div className="row mb-4">
                <div className="col-md-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h5 className="text-success">
                                <i className="fas fa-arrow-up me-2"></i>
                                {totalIn}
                            </h5>
                            <p className="mb-0 text-muted">Total entrées</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h5 className="text-danger">
                                <i className="fas fa-arrow-down me-2"></i>
                                {totalOut}
                            </h5>
                            <p className="mb-0 text-muted">Total sorties</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h5 className={netChange >= 0 ? 'text-success' : 'text-danger'}>
                                <i className="fas fa-chart-line me-2"></i>
                                {netChange >= 0 ? '+' : ''}{netChange}
                            </h5>
                            <p className="mb-0 text-muted">Évolution nette</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h5 className={currentStock >= 0 ? 'text-success' : 'text-danger'}>
                                <i className="fas fa-cubes me-2"></i>
                                {currentStock}
                            </h5>
                            <p className="mb-0 text-muted">Stock actuel</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header bg-transparent">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <h5 className="mb-0">
                                <i className="fas fa-history text-info me-2"></i>
                                {allMovements.length} mouvement(s) trouvé(s)
                            </h5>
                        </div>
                        <div className="col-md-6 text-end">
                            <div className="d-flex justify-content-end gap-2">
                                <span className="badge bg-success">
                                    <i className="fas fa-arrow-up me-1"></i>
                                    {allMovements.filter(m => m.type === 'in').length} entrées
                                </span>
                                <span className="badge bg-danger">
                                    <i className="fas fa-arrow-down me-1"></i>
                                    {allMovements.filter(m => m.type === 'out').length} sorties
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="table-light">
                                <tr>
                                    <th>Date</th>
                                    <th>Type</th>
                                    <th>Quantité</th>
                                    <th>Stock après</th>
                                    <th>Commentaire</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allMovements.map((movement, index) => {
                                    // Calculer le stock après ce mouvement en partant de 0 et en ajoutant/soustrayant chronologiquement
                                    let stockAfter = 0;
                                    for (let i = 0; i <= index; i++) {
                                        const m = allMovements[i];
                                        if (m.type === 'in') {
                                            stockAfter += m.quantity;
                                        } else {
                                            stockAfter -= m.quantity;
                                        }
                                    }
                                    
                                    return (
                                        <tr key={movement.id} className={movement.id === 'initial' ? 'table-info' : ''}>
                                            <td>
                                                <small className="text-muted">
                                                    {new Date(movement.createdAt).toLocaleString('fr-FR')}
                                                </small>
                                            </td>
                                            <td>
                                                <span className={`badge ${movement.type === 'in' ? 'bg-success' : 'bg-danger'}`}>
                                                    {movement.type === 'in' ? 'Entrée' : 'Sortie'}
                                                    {movement.id === 'initial' && ' (Initial)'}
                                                </span>
                                            </td>
                                            <td className={movement.type === 'in' ? 'text-success' : 'text-danger'}>
                                                <strong>{movement.type === 'in' ? '+' : '-'}{movement.quantity}</strong>
                                            </td>
                                            <td>
                                                <span className={`fw-bold ${stockAfter < 0 ? 'text-danger' : stockAfter === 0 ? 'text-warning' : 'text-success'}`}>
                                                    {stockAfter}
                                                </span>
                                                {stockAfter < 0 && (
                                                    <span className="badge bg-danger ms-2">Stock négatif</span>
                                                )}
                                            </td>
                                            <td>
                                                {movement.comment ? (
                                                    <small className="text-muted">{movement.comment}</small>
                                                ) : (
                                                    <span className="text-muted">-</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Composant Liste des Mouvements
function MovementList({ movements }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProduct, setSelectedProduct] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [dateRange, setDateRange] = useState('all');

    // Obtenir la liste unique des produits
    const uniqueProducts = [...new Set(movements.map(m => m.product.id))].map(id => 
        movements.find(m => m.product.id === id).product
    );

    const filteredMovements = movements
        .filter(movement => {
            const matchesSearch = 
                movement.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                movement.product.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (movement.comment && movement.comment.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesProduct = !selectedProduct || movement.product.id === parseInt(selectedProduct);
            const matchesType = !selectedType || movement.type === selectedType;
            
            let matchesDate = true;
            if (dateRange !== 'all') {
                const movementDate = new Date(movement.createdAt);
                const today = new Date();
                const diffTime = Math.abs(today - movementDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                
                if (dateRange === 'today' && diffDays > 0) matchesDate = false;
                if (dateRange === 'week' && diffDays > 7) matchesDate = false;
                if (dateRange === 'month' && diffDays > 30) matchesDate = false;
            }
            
            return matchesSearch && matchesProduct && matchesType && matchesDate;
        });

    return (
        <div>
            <div className="mb-4">
                <h2 className="mb-1">Historique des mouvements</h2>
                <p className="text-muted mb-0">Suivez tous les mouvements de stock</p>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="row mb-3">
                        <div className="col-md-3">
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="fas fa-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Rechercher un mouvement..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={selectedProduct}
                                onChange={(e) => setSelectedProduct(e.target.value)}
                            >
                                <option value="">Tous les produits</option>
                                {uniqueProducts.map(product => (
                                    <option key={product.id} value={product.id}>
                                        {product.name} ({product.reference})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <select
                                className="form-select"
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                            >
                                <option value="">Tous les types</option>
                                <option value="in">Entrées uniquement</option>
                                <option value="out">Sorties uniquement</option>
                            </select>
                        </div>
                        <div className="col-md-2">
                            <select
                                className="form-select"
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                            >
                                <option value="all">Toutes les dates</option>
                                <option value="today">Aujourd'hui</option>
                                <option value="week">Cette semaine</option>
                                <option value="month">Ce mois</option>
                            </select>
                        </div>
                        <div className="col-md-2">
                            <span className="badge bg-primary">
                                {filteredMovements.length} mouvement(s)
                            </span>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="table-light">
                                <tr>
                                    <th>Date</th>
                                    <th>Produit</th>
                                    <th>Type</th>
                                    <th>Quantité</th>
                                    <th>Prix unitaire</th>
                                    <th>Valeur totale</th>
                                    <th>Stock après</th>
                                    <th>Commentaire</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredMovements.map(movement => (
                                    <tr key={movement.id}>
                                        <td>
                                            <small className="text-muted">
                                                {new Date(movement.createdAt).toLocaleString('fr-FR')}
                                            </small>
                                        </td>
                                        <td>
                                            <div>
                                                <strong>{movement.product.name}</strong>
                                                <br />
                                                <small className="text-muted">{movement.product.reference}</small>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${movement.type === 'in' ? 'bg-success' : 'bg-danger'}`}>
                                                {movement.type === 'in' ? 'Entrée' : 'Sortie'}
                                            </span>
                                        </td>
                                        <td className={movement.type === 'in' ? 'text-success' : 'text-danger'}>
                                            <strong>{movement.type === 'in' ? '+' : '-'}{movement.quantity}</strong>
                                        </td>
                                        <td>
                                            {movement.unitPrice !== null ? (
                                                <span className="badge bg-info">{movement.unitPrice.toFixed(2)} €</span>
                                            ) : (
                                                <span className="text-muted">-</span>
                                            )}
                                        </td>
                                        <td>
                                            {movement.unitPrice !== null ? (
                                                <span className="badge bg-info">{movement.unitPrice * movement.quantity} €</span>
                                            ) : (
                                                <span className="text-muted">-</span>
                                            )}
                                        </td>
                                        <td>
                                            <span className={`fw-bold ${movement.type === 'in' ? 'text-success' : 'text-danger'}`}>
                                                {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                                            </span>
                                        </td>
                                        <td>
                                            {movement.comment ? (
                                                <small className="text-muted">{movement.comment}</small>
                                            ) : (
                                                <span className="text-muted">-</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Composant Statistiques
function Statistics({ products, movements }) {
    // Calculs de base
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.isLowStock).length;
    const totalMovements = movements.length;
    const movementsIn = movements.filter(m => m.type === 'in').length;
    const movementsOut = movements.filter(m => m.type === 'out').length;
    
    // Calculs de prix
    const totalStockValue = products.reduce((sum, p) => sum + (p.quantity * (p.unitPrice || 0)), 0);
    const totalMovementsValue = movements.reduce((sum, m) => {
        const value = m.quantity * (m.unitPrice || 0);
        return sum + (m.type === 'in' ? value : -value);
    }, 0);
    
    // Mouvements par jour (7 derniers jours)
    const last7Days = Array.from({length: 7}, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toISOString().split('T')[0];
    }).reverse();
    
    const movementsByDay = last7Days.map(date => ({
        date,
        count: movements.filter(m => m.createdAt.startsWith(date)).length,
        value: movements.filter(m => m.createdAt.startsWith(date))
            .reduce((sum, m) => sum + (m.quantity * (m.unitPrice || 0) * (m.type === 'in' ? 1 : -1)), 0)
    }));
    
    // Distribution des mouvements
    const movementDistribution = [
        { type: 'Entrées', count: movementsIn, percentage: totalMovements > 0 ? (movementsIn / totalMovements * 100).toFixed(1) : 0 },
        { type: 'Sorties', count: movementsOut, percentage: totalMovements > 0 ? (movementsOut / totalMovements * 100).toFixed(1) : 0 }
    ];
    
    // Top produits actifs
    const productActivity = products.map(product => {
        const productMovements = movements.filter(m => m.product.id === product.id);
        const totalIn = productMovements.filter(m => m.type === 'in').reduce((sum, m) => sum + m.quantity, 0);
        const totalOut = productMovements.filter(m => m.type === 'out').reduce((sum, m) => sum + m.quantity, 0);
        return {
            ...product,
            totalMovements: productMovements.length,
            totalIn,
            totalOut,
            netChange: totalIn - totalOut,
            stockValue: product.quantity * (product.unitPrice || 0)
        };
    }).sort((a, b) => b.totalMovements - a.totalMovements).slice(0, 5);
    
    // Distribution par catégorie
    const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
    const categoryStats = categories.map(category => {
        const categoryProducts = products.filter(p => p.category === category);
        const totalQuantity = categoryProducts.reduce((sum, p) => sum + p.quantity, 0);
        const totalValue = categoryProducts.reduce((sum, p) => sum + (p.quantity * (p.unitPrice || 0)), 0);
        return { category, count: categoryProducts.length, quantity: totalQuantity, value: totalValue };
    });
    
    // Statistiques de prix
    const avgUnitPrice = products.length > 0 ? products.reduce((sum, p) => sum + (p.unitPrice || 0), 0) / products.length : 0;
    const maxUnitPrice = Math.max(...products.map(p => p.unitPrice || 0));
    const minUnitPrice = Math.min(...products.map(p => p.unitPrice || 0).filter(p => p > 0));
    
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Statistiques</h2>
                    <p className="text-muted mb-0">Vue d'ensemble de votre gestion de stock</p>
                </div>
                <div className="d-flex gap-2">
                    <span className="badge bg-primary">
                        <i className="fas fa-calendar me-1"></i>
                        {new Date().toLocaleDateString('fr-FR')}
                    </span>
                </div>
            </div>

            {/* Métriques principales */}
            <div className="row mb-4">
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body text-center">
                            <div className="display-6 text-primary mb-2">
                                <i className="fas fa-boxes"></i>
                            </div>
                            <h3 className="mb-1">{totalProducts}</h3>
                            <p className="text-muted mb-0">Produits</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body text-center">
                            <div className="display-6 text-success mb-2">
                                <i className="fas fa-euro-sign"></i>
                            </div>
                            <h3 className="mb-1">{totalStockValue.toFixed(2)} €</h3>
                            <p className="text-muted mb-0">Valeur stock</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body text-center">
                            <div className="display-6 text-warning mb-2">
                                <i className="fas fa-exclamation-triangle"></i>
                            </div>
                            <h3 className="mb-1">{lowStockProducts}</h3>
                            <p className="text-muted mb-0">Stock bas</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body text-center">
                            <div className="display-6 text-info mb-2">
                                <i className="fas fa-chart-line"></i>
                            </div>
                            <h3 className="mb-1">{totalMovements}</h3>
                            <p className="text-muted mb-0">Mouvements</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Graphique des mouvements par jour */}
                <div className="col-md-6 mb-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-chart-bar text-primary me-2"></i>
                                Mouvements (7 derniers jours)
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-end" style={{height: '200px'}}>
                                {movementsByDay.map((day, index) => (
                                    <div key={day.date} className="d-flex flex-column align-items-center">
                                        <div className="mb-2">
                                            <div 
                                                className="bg-primary rounded" 
                                                style={{
                                                    width: '20px',
                                                    height: `${Math.max(day.count * 10, 5)}px`
                                                }}
                                            ></div>
                                        </div>
                                        <small className="text-muted">
                                            {new Date(day.date).toLocaleDateString('fr-FR', {day: '2-digit', month: '2-digit'})}
                                        </small>
                                        <small className="text-muted">{day.count}</small>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Distribution des mouvements */}
                <div className="col-md-6 mb-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-pie-chart text-success me-2"></i>
                                Distribution des mouvements
                            </h5>
                        </div>
                        <div className="card-body">
                            {movementDistribution.map((item, index) => (
                                <div key={item.type} className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="d-flex align-items-center">
                                        <div 
                                            className="rounded me-3" 
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                backgroundColor: index === 0 ? '#28a745' : '#dc3545'
                                            }}
                                        ></div>
                                        <span>{item.type}</span>
                                    </div>
                                    <div className="text-end">
                                        <div className="fw-bold">{item.count}</div>
                                        <small className="text-muted">{item.percentage}%</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Top produits actifs */}
                <div className="col-md-6 mb-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-star text-warning me-2"></i>
                                Top 5 produits actifs
                            </h5>
                        </div>
                        <div className="card-body">
                            {productActivity.map((product, index) => (
                                <div key={product.id} className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="d-flex align-items-center">
                                        <span className="badge bg-light text-dark me-2">#{index + 1}</span>
                                        <div>
                                            <div className="fw-bold">{product.name}</div>
                                            <small className="text-muted">{product.reference}</small>
                                        </div>
                                    </div>
                                    <div className="text-end">
                                        <div className="fw-bold">{product.totalMovements} mouvements</div>
                                        <small className="text-muted">{product.stockValue.toFixed(2)} €</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Distribution par catégorie */}
                <div className="col-md-6 mb-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-tags text-info me-2"></i>
                                Valeur par catégorie
                            </h5>
                        </div>
                        <div className="card-body">
                            {categoryStats.map((stat, index) => (
                                <div key={stat.category} className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="d-flex align-items-center">
                                        <div 
                                            className="rounded me-3" 
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                backgroundColor: `hsl(${index * 60}, 70%, 50%)`
                                            }}
                                        ></div>
                                        <div>
                                            <div className="fw-bold">{stat.category}</div>
                                            <small className="text-muted">{stat.count} produits</small>
                                        </div>
                                    </div>
                                    <div className="text-end">
                                        <div className="fw-bold">{stat.value.toFixed(2)} €</div>
                                        <small className="text-muted">{stat.quantity} unités</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistiques de prix */}
            <div className="row">
                <div className="col-12">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-euro-sign text-success me-2"></i>
                                Statistiques de prix
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-3 text-center">
                                    <div className="p-3">
                                        <h4 className="text-primary mb-1">{avgUnitPrice.toFixed(2)} €</h4>
                                        <small className="text-muted">Prix moyen</small>
                                    </div>
                                </div>
                                <div className="col-md-3 text-center">
                                    <div className="p-3">
                                        <h4 className="text-success mb-1">{maxUnitPrice.toFixed(2)} €</h4>
                                        <small className="text-muted">Prix max</small>
                                    </div>
                                </div>
                                <div className="col-md-3 text-center">
                                    <div className="p-3">
                                        <h4 className="text-warning mb-1">{minUnitPrice.toFixed(2)} €</h4>
                                        <small className="text-muted">Prix min</small>
                                    </div>
                                </div>
                                <div className="col-md-3 text-center">
                                    <div className="p-3">
                                        <h4 className="text-info mb-1">{totalMovementsValue.toFixed(2)} €</h4>
                                        <small className="text-muted">Valeur mouvements</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Composant Dashboard
function Dashboard({ products, movements }) {
    const lowStockCount = products.filter(p => p.isLowStock).length;
    const totalProducts = products.length;
    const totalStockValue = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalMovements = movements.length;
    const recentMovements = movements.slice(0, 5);

    return (
        <div>
            <div className="mb-4">
                <h2 className="mb-1">Tableau de bord</h2>
                <p className="text-muted mb-0">Vue d'ensemble de votre gestion de stock</p>
            </div>
            
            {/* Métriques principales */}
            <div className="stats-grid">
                <div className="metric-card primary">
                    <div className="content">
                        <h3>{totalProducts}</h3>
                        <p>Total produits</p>
                    </div>
                    <i className="fas fa-boxes icon"></i>
                </div>
                <div className="metric-card warning">
                    <div className="content">
                        <h3>{lowStockCount}</h3>
                        <p>Stock bas</p>
                    </div>
                    <i className="fas fa-exclamation-triangle icon"></i>
                </div>
                <div className="metric-card info">
                    <div className="content">
                        <h3>{totalStockValue}</h3>
                        <p>Total en stock</p>
                    </div>
                    <i className="fas fa-cubes icon"></i>
                </div>
                <div className="metric-card success">
                    <div className="content">
                        <h3>{totalMovements}</h3>
                        <p>Total mouvements</p>
                    </div>
                    <i className="fas fa-chart-line icon"></i>
                </div>
            </div>

            {lowStockCount > 0 && (
                <div className="alert alert-warning border-0 shadow-sm">
                    <div className="d-flex align-items-center">
                        <i className="fas fa-exclamation-triangle me-3 fa-lg"></i>
                        <div>
                            <h5 className="mb-1">Alertes de stock</h5>
                            <p className="mb-0">{lowStockCount} produit(s) ont un stock inférieur au seuil d'alerte.</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="row">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-exclamation-triangle text-warning me-2"></i>
                                Produits en stock bas
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="list-group list-group-flush">
                                {products.filter(p => p.isLowStock).map(product => (
                                    <div key={product.id} className="list-group-item border-0 px-0">
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <strong>{product.name}</strong>
                                                <br />
                                                <small className="text-muted">{product.reference}</small>
                                            </div>
                                            <span className="badge bg-danger">{product.quantity} / {product.alertThreshold}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header bg-transparent">
                            <h5 className="mb-0">
                                <i className="fas fa-history text-info me-2"></i>
                                Derniers mouvements
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="list-group list-group-flush">
                                {recentMovements.map(movement => (
                                    <div key={movement.id} className="list-group-item border-0 px-0">
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <strong>{movement.product.name}</strong>
                                                <br />
                                                <small className="text-muted">{new Date(movement.createdAt).toLocaleString('fr-FR')}</small>
                                            </div>
                                            <span className={`badge ${movement.type === 'in' ? 'bg-success' : 'bg-danger'}`}>
                                                {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Application principale
function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [movements, setMovements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProductModal, setShowProductModal] = useState(false);
    const [showMovementModal, setShowMovementModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [viewingProductMovements, setViewingProductMovements] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [productsData, movementsData] = await Promise.all([
                apiService.get('/products'),
                apiService.get('/stock-movements')
            ]);
            setProducts(productsData.data || []);
            setMovements(movementsData.data || []);
        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
        }
        setLoading(false);
    };

    const handleProductSubmit = async (formData) => {
        try {
            if (editingProduct) {
                await apiService.put(`/products/${editingProduct.id}`, formData);
            } else {
                await apiService.post('/products', formData);
            }
            setShowProductModal(false);
            setEditingProduct(null);
            loadData();
        } catch (error) {
            console.error('Erreur lors de la sauvegarde:', error);
            alert('Erreur lors de la sauvegarde : ' + error.message);
        }
    };

    const handleMovementSubmit = async (formData) => {
        try {
            await apiService.post('/stock-movements', formData);
            setShowMovementModal(false);
            setSelectedProduct(null);
            loadData();
        } catch (error) {
            console.error('Erreur lors de la sauvegarde du mouvement:', error);
            alert('Erreur lors de la sauvegarde du mouvement : ' + error.message);
        }
    };

    const handleDeleteProduct = async (product) => {
        if (confirm(`Êtes-vous sûr de vouloir supprimer le produit "${product.name}" ?`)) {
            try {
                await apiService.delete(`/products/${product.id}`);
                loadData();
            } catch (error) {
                console.error('Erreur lors de la suppression:', error);
                alert('Erreur lors de la suppression : ' + error.message);
            }
        }
    };

    const handleEditProduct = (product = null) => {
        setEditingProduct(product);
        setShowProductModal(true);
    };

    const handleAddMovement = (product = null) => {
        setSelectedProduct(product);
        setShowMovementModal(true);
    };

    const handleViewMovements = (product) => {
        setViewingProductMovements(product);
        setActiveTab('movements');
    };

    const handleBackFromProductMovements = () => {
        setViewingProductMovements(null);
        setActiveTab('products');
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-content">
                    <div className="loading-spinner"></div>
                    <p>Chargement de l'application...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="sidebar">
                <div className="sidebar-header">
                    <h4>
                        <i className="fas fa-boxes logo-icon"></i>
                        StockUs
                    </h4>
                </div>
                <nav className="nav flex-column">
                    <button
                        className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <i className="fas fa-tachometer-alt"></i>
                        Tableau de bord
                    </button>
                    <button
                        className={`nav-link ${activeTab === 'products' ? 'active' : ''}`}
                        onClick={() => setActiveTab('products')}
                    >
                        <i className="fas fa-boxes"></i>
                        Produits
                    </button>
                    <button
                        className={`nav-link ${activeTab === 'movements' ? 'active' : ''}`}
                        onClick={() => setActiveTab('movements')}
                    >
                        <i className="fas fa-history"></i>
                        Mouvements
                    </button>
                    <button
                        className={`nav-link ${activeTab === 'statistics' ? 'active' : ''}`}
                        onClick={() => setActiveTab('statistics')}
                    >
                        <i className="fas fa-chart-bar"></i>
                        Statistiques
                    </button>
                </nav>
            </div>
            <div className="main-content">
                {activeTab === 'dashboard' && (
                    <Dashboard products={products} movements={movements} />
                )}
                {activeTab === 'products' && (
                    <ProductList
                        products={products}
                        onEdit={handleEditProduct}
                        onDelete={handleDeleteProduct}
                        onAddMovement={handleAddMovement}
                        onViewMovements={handleViewMovements}
                    />
                )}
                {activeTab === 'movements' && viewingProductMovements ? (
                    <ProductMovements
                        product={viewingProductMovements}
                        movements={movements}
                        onBack={handleBackFromProductMovements}
                    />
                ) : activeTab === 'movements' && (
                    <MovementList movements={movements} />
                )}
                {activeTab === 'statistics' && (
                    <Statistics products={products} movements={movements} />
                )}
            </div>

            <Modal
                show={showProductModal}
                onClose={() => {
                    setShowProductModal(false);
                    setEditingProduct(null);
                }}
                title={editingProduct ? 'Modifier le produit' : 'Nouveau produit'}
            >
                <ProductForm
                    product={editingProduct}
                    onSubmit={handleProductSubmit}
                    onCancel={() => {
                        setShowProductModal(false);
                        setEditingProduct(null);
                    }}
                />
            </Modal>

            <Modal
                show={showMovementModal}
                onClose={() => {
                    setShowMovementModal(false);
                    setSelectedProduct(null);
                }}
                title="Nouveau mouvement de stock"
            >
                <MovementForm
                    products={products}
                    onSubmit={handleMovementSubmit}
                    onCancel={() => {
                        setShowMovementModal(false);
                        setSelectedProduct(null);
                    }}
                />
            </Modal>
        </div>
    );
}

// Rendu de l'application
ReactDOM.render(<App />, document.getElementById('root')); 
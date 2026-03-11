import { useState, useEffect } from 'react';
import type { Product, ProductInput } from '../types';

interface ProductFormProps {
  product?: Product | null;
  onSave: (data: ProductInput) => void;
  onCancel: () => void;
}

export function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price.toString());
      setCategory(product.category);
    } else {
      setName('');
      setPrice('');
      setCategory('');
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim(),
      price: parseFloat(price) || 0,
      category: category.trim(),
    });
  };

  return (
    <div className="form-container">
      <h2 className="page-title">{product ? 'Editar Produto' : 'Criar Produto'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="product-name">
            Nome do Produto
          </label>
          <input
            id="product-name"
            type="text"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite o nome do produto"
            data-testid="product-name-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="product-price">
            Preço
          </label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            min="0"
            className="form-input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Digite o preço"
            data-testid="product-price-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="product-category">
            Categoria
          </label>
          <input
            id="product-category"
            type="text"
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Digite a categoria"
            data-testid="product-category-input"
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            data-testid="cancel-product-button"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            data-testid="save-product-button"
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}


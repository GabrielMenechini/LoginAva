import type { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📦</div>
        <h3 className="empty-state-title">Nenhum produto encontrado</h3>
        <p className="empty-state-text">Clique em "Criar Produto" para adicionar o primeiro produto.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} data-testid={`product-row-${product.id}`}>
              <td className="product-name">{product.name}</td>
              <td className="product-price">R$ {product.price.toFixed(2)}</td>
              <td>
                <span className="product-category">{product.category}</span>
              </td>
              <td className="actions-cell">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => onEdit(product)}
                  data-testid={`edit-product-button-${product.id}`}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(product)}
                  data-testid={`delete-product-button-${product.id}`}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


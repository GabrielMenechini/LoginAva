import { useState } from 'react';
import type { Product, ProductInput } from '../types';
import { ProductList } from '../components/ProductList';
import { ProductForm } from '../components/ProductForm';
import { ConfirmModal } from '../components/ConfirmModal';

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'Notebook', price: 2999.99, category: 'Eletrônicos' },
    { id: 2, name: 'Mouse', price: 89.90, category: 'Periféricos' },
    { id: 3, name: 'Teclado', price: 199.99, category: 'Periféricos' },
  ]);
  
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const handleCreate = () => {
    setEditingProduct(null);
    setView('form');
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setView('form');
  };

  const handleDelete = (product: Product) => {
    setProductToDelete(product);
  };

  const handleSave = (data: ProductInput) => {
    if (editingProduct) {
      setProducts(products.map(p => 
        p.id === editingProduct.id 
          ? { ...data, id: editingProduct.id }
          : p
      ));
    } else {
      const newProduct: Product = {
        ...data,
        id: Math.max(0, ...products.map(p => p.id)) + 1,
      };
      setProducts([...products, newProduct]);
    }
    setView('list');
    setEditingProduct(null);
  };

  const handleCancel = () => {
    setView('list');
    setEditingProduct(null);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      setProducts(products.filter(p => p.id !== productToDelete.id));
      setProductToDelete(null);
    }
  };

  return (
    <div>
      {view === 'list' ? (
        <>
          <div className="toolbar">
            <button
              className="btn btn-primary"
              onClick={handleCreate}
              data-testid="create-product-button"
            >
              + Criar Produto
            </button>
          </div>
          <ProductList
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </>
      ) : (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {productToDelete && (
        <ConfirmModal
          title="Confirmar Exclusão"
          message={`Tem certeza que deseja excluir o produto "${productToDelete.name}"?`}
          onConfirm={confirmDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  );
}


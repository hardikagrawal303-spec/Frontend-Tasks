
import ProductCard from './ProductCard'
import './App.css'

function App() {
  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="products">
        <ProductCard
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
          title="Headphones"
          description="High quality wireless headphones."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
          title="Smart Watch"
          description="A smart watch with amazing features."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
          title="Shoes"
          description="Comfortable shoes for everyday use."
        />
      </div>
    </div>
  )
}

export default App

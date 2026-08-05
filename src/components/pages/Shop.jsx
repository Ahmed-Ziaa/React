import React, { useEffect, useState, useContext } from 'react'
import { CartContext } from '../../contexts/CartContext'

function Shop() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // API Fetch
  useEffect(() => {

    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })

  }, [])

  const { addToCart } = useContext(CartContext)

  return (
    <>

     <div
        id="carouselExampleSlidesOnly"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
              className="d-block w-100"
              alt="Pbanner"
            />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">

          {loading ? (

            <div className="text-center my-5">
              <div className="spinner-border text-info" role="status">
              .  <span className="visually-hidden">Loading...</span>
              </div>
            </div>

          ) : (

            products.map((element) => (
            
              <div
                key={element.id}
                className="card mx-2 my-2"
                style={{ width: '15rem' }}
              >
                
                <div className="box box1">
                  <img
                    src={element.image}
                    className="my-3 card-img-top"
                    alt="product"
                    style={{ height: '200px', objectFit: 'contain' }}
                  />
                </div>

                <div className="card-body">
                  <h5 className="card-title">
                    {element.category}
                  </h5>

                  <p className="card-text">
                    {element.description.slice(0, 60)}...
                  </p>

                  <p>
                    Rs. <del>1500</del>{' '}
                    <strong>{element.price}</strong>
                  </p>

                  <button
                    className="btn btn-outline-info"
                    onClick={() => addToCart(element)}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>

            ))

          )}

        </div>
      </div>
    </>
  )
}

export default Shop 
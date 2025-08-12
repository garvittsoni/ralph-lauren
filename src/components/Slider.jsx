import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Importing images from the src/image folder
import banner1 from '../image/banner_img_01.jpg';
import category2 from '../image/category_img_02.jpg';
import banner3 from '../image/banner_img_03.jpg';

const Slider = () => {
    return (
        <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
            {/* Indicators */}
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>

            {/* Slides */}
            <div className="carousel-inner">
                {/* Slide 1 */}
                <div className="carousel-item active" data-bs-interval="3000">
                    <div className="d-flex flex-column flex-md-row align-items-center" style={{ minHeight: "100vh" }}>
                        <div className="w-100 w-md-50 p-5 text-start">
                            <h1 className="display-4 fw-bold">Welcome to TrendMart</h1>
                            <p className="lead text-secondary">
                                Discover premium products curated just for you. Quality and style at your fingertips.
                            </p>
                            <button className="btn btn-danger btn-lg mt-3">Shop Now</button>
                        </div>
                        <div className="w-100 w-md-50">
                            <img src={banner1} className="img-fluid w-100 h-100 object-fit-cover" alt="Slide 1" />
                        </div>
                    </div>
                </div>

                {/* Slide 2 */}
                <div className="carousel-item" data-bs-interval="3000">
                    <div className="d-flex flex-column flex-md-row align-items-center" style={{ minHeight: "100vh" }}>
                        <div className="w-100 w-md-50 p-5 text-start">
                            <h1 className="display-4 fw-bold">Fresh New Arrivals</h1>
                            <p className="lead text-secondary">
                                Stay ahead of trends with our latest fashion and lifestyle collections.
                            </p>
                            <button className="btn btn-danger btn-lg mt-3">Explore Now</button>
                        </div>
                        <div className="w-100 w-md-50">
                            <img src={category2} className="img-fluid w-100 h-100 object-fit-cover" alt="Slide 2" />
                        </div>
                    </div>
                </div>

                {/* Slide 3 */}
                <div className="carousel-item" data-bs-interval="3000">
                    <div className="d-flex flex-column flex-md-row align-items-center" style={{ minHeight: "100vh" }}>
                        <div className="w-100 w-md-50 p-5 text-start">
                            <h1 className="display-4 fw-bold">Unbeatable Deals</h1>
                            <p className="lead text-secondary">
                                Don't miss out on limited-time discounts and top offers today.
                            </p>
                            <button className="btn btn-danger btn-lg mt-3">Grab Deals</button>
                        </div>
                        <div className="w-100 w-md-50">
                            <img src={banner3} className="img-fluid w-100 h-100 object-fit-cover" alt="Slide 3" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                <span className="fs-2 text-danger" aria-hidden="true">&#10094;</span>
                <span className="visually-hidden">Previous</span>
            </button>

            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                <span className="fs-2 text-danger" aria-hidden="true">&#10095;</span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Slider;

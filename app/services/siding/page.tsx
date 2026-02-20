
import React from 'react';
import Image from 'next/image';
import ImageComparison from '@/app/components/ImageComparison';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Expert Siding Services in Boston, MA | D&D General Contracting",
    description: "Transform your home's exterior with our top-quality siding installation and repair services in Boston. We specialize in vinyl, fiber cement, and wood siding.",
    keywords: "siding contractor Boston, siding installation, vinyl siding, fiber cement siding, wood siding, siding repair, Boston general contractor",
};

const SidingPage = () => {
  return (
    <div className="container py-5">
      <header className="text-center mb-5">
        <h1 className="display-4">Siding Services</h1>
        <p className="lead">Protect and beautify your home with our expert siding solutions.</p>
      </header>

      <main>
        <section className="py-5">
          <div className="row">
            <div className="col-md-6 mb-4">
              <Image
                src="/house-wrap-siding-general-contractor-boston.jpeg"
                alt="Professional siding installation with house wrap"
                width={800}
                height={600}
                className="rounded shadow img-fluid"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <div className="col-md-6 d-flex flex-column justify-content-center">
              <h2>Quality Siding, Expertly Installed</h2>
              <p>
                Your home&apos;s siding is its first line of defense against the elements and a key component of its curb appeal. At D&D General Contracting, we provide durable, high-quality siding options that not only protect your home but also enhance its beauty and value.
              </p>
              <p>
                Whether you&apos;re looking for the low-maintenance appeal of vinyl, the durability of fiber cement, or the classic look of wood, our team has the expertise to deliver a flawless installation.
              </p>
            </div>
          </div>
        </section>

        <section className="py-5">
          <h2 className="text-center mb-4">Before & After: Siding Transformation</h2>
          <ImageComparison
            before="/house-wrap-siding-general-contractor-boston.jpeg"
            after="/vinyl-siding-before-general-contractor-boston.jpeg"
            alt="Working on a Vynll siding installation of a house in boston view of a siding replacement project"
            isActive={true}
          />
        </section>

        <section className="py-5">
          <h2 className="text-center mb-4">Our Siding Options</h2>
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <Image src="/vinyl-siding-installation-boston.jpg" alt="Vinyl Siding" width={800} height={600} className="card-img-top" style={{ width: '100%', height: 'auto' }} />
                <div className="card-body">
                  <h5 className="card-title">Vinyl Siding</h5>
                  <p className="card-text">A popular, versatile, and low-maintenance option available in a wide variety of colors and styles to suit any home.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <Image src="/fiber-cement-siding-installation-boston.jpg" alt="Fiber Cement Siding" width={800} height={600} className="card-img-top" style={{ width: '100%', height: 'auto' }} />
                <div className="card-body">
                  <h5 className="card-title">Fiber Cement Siding</h5>
                  <p className="card-text">Known for its exceptional durability, resistance to fire and pests, and ability to mimic the look of natural wood or stone.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <Image src="/cedar-shake-siding-installation-boston.jpg" alt="Wood Siding" width={800} height={600} className="card-img-top" style={{ width: '100%', height: 'auto' }} />
                <div className="card-body">
                  <h5 className="card-title">Wood Siding</h5>
                  <p className="card-text">Offers a timeless, natural beauty that can be stained or painted. Cedar and redwood are popular choices for their classic look and durability.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SidingPage;

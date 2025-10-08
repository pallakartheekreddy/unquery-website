import { useRef } from 'react'

function App() {
  const contactRef = useRef(null)

  const openContactModal = () => {
    if (!contactRef.current) return
    const headerHeight = 80
    const elementTop = contactRef.current.offsetTop - headerHeight + 110
    window.scrollTo({ top: elementTop, behavior: 'smooth' })
  }

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToWhyChoose = (event) => {
    event.preventDefault()
    const el = document.querySelector('.text-wrapper-23')
    if (!el) return
    const headerHeight = 80
    const elementTop = el.offsetTop - headerHeight + 10
    window.scrollTo({ top: elementTop, behavior: 'smooth' })
  }

  const submitContactForm = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const name = form.name.value
    const email = form.email.value
    const message = form.message.value

    const submitBtn = form.querySelector('.submit-btn')
    const originalText = submitBtn.textContent
    submitBtn.textContent = 'Sending...'
    submitBtn.disabled = true

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
      const result = await response.json()
      if (result.success) {
        showToast('success', 'Message sent successfully!')
        form.reset()
      } else {
        showToast('error', result.message || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      console.error('Error submitting form:', err)
      showToast('error', 'Network error. Please check your connection and try again.')
    } finally {
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    }
  }

  const showToast = (type = 'success', message = "Thank you for contacting us. We'll get back to you within 24 hours.") => {
    const toast = document.getElementById('toast')
    const toastContent = toast.querySelector('.toast-content')
    if (type === 'error') {
      toastContent.innerHTML = `<h4 style=\"color: #dc3545;\">Error!</h4><p>${message}</p>`
      toast.style.borderLeft = '4px solid #dc3545'
    } else {
      toastContent.innerHTML = `<h4 style=\"color: #28a745;\">Message Sent!</h4><p>${message}</p>`
      toast.style.borderLeft = '4px solid #28a745'
    }
    toast.classList.add('show')
    setTimeout(() => closeToast(), 5000)
  }

  const closeToast = () => {
    const toast = document.getElementById('toast')
    toast.classList.remove('show')
  }

  return (
    <div className="unquery-landing-page">
      <nav className="app-bar">
        <div className="app-bar-content">
          <div className="logo">
            <img className="logo-img" src="/images/group-8674.png" alt="unQuery Logo" />
          </div>
          <div className="nav-links">
            <a href="#" className="nav-link" onClick={scrollToTop}>Home</a>
            <a href="#" className="nav-link" onClick={scrollToWhyChoose}>Why Choose unQuery</a>
            <button className="get-in-touch-btn" onClick={openContactModal}>Get in Touch</button>
          </div>
        </div>
      </nav>

      <div className="div">
        <div className="rectangle"></div>
        <img className="group" src="/images/group-8677.png" />
        <div className="rectangle-2"></div>
        <div className="rectangle-3"></div>
        <div className="rectangle-4"></div>
        <div className="rectangle-5"></div>
        <div className="rectangle-6"></div>
        <div className="rectangle-7"></div>
        <div className="rectangle-8"></div>
        <div className="rectangle-9"></div>
        <img className="mask-group" src="/images/mask-group.svg" />
        <div className="rectangle-10"></div>
        <p className="reimagine-data">
          <span className="text-wrapper">Reimagine Data Queries — <br /></span>
          <span className="span">AI Just Made It Easy.</span>
        </p>
        <p className="p">Unlock intelligent querying. Ask in plain language, get instant, accurate insights.</p>
        <button onClick={() => window.open('https://sandbox.unquery.ai/login', '_blank')} className="text-wrapper-2">Try unQuery for Free<img className="arrow-right" src="/images/arrow-right.svg" /></button>
        <a href="https://www.youtube.com/embed/pTKjp3lKKwQ" target="_blank" className="text-wrapper-3">Watch a Demo</a>
        <a href="https://www.youtube.com/embed/pTKjp3lKKwQ" target="_blank" className="video-duotone">
          <div className="overlap-group">
            <img className="subtract" src="/images/subtract.svg" />
            <img className="vector" src="/images/vector-10.svg" />
            <div className="ellipse"></div>
          </div>
        </a>
        <div className="text-wrapper-7">AI-Driven. Business-Focused. Insight-Ready</div>
        <p className="text-wrapper-8">Built With You in Mind</p>
        <p className="text-wrapper-9">Built by AI experts for businesses that need reliable, fast, and intelligent data processing.</p>
        <p className="text-wrapper-10">Empowering every decision-maker with instant data access.</p>
        <div className="text-wrapper-11">Smart Querying</div>
        <div className="text-wrapper-12">For Enterprise Teams:</div>
        <p className="text-wrapper-13">Advanced AI algorithms understand and process complex queries with precision and speed</p>
        <p className="business-analysts">
          <span className="text-wrapper-14">Business Analysts, Product Managers</span>
          <span className="text-wrapper-15"> — <br />get answers instantly without SQL.<br /></span>
          <span className="text-wrapper-16"><br /></span>
          <span className="text-wrapper-14">Sales &amp; Marketing Teams</span>
          <span className="text-wrapper-15"> — <br />understand customer behaviour, campaign performance, and sales pipelines with ease.<br /><br /></span>
          <span className="text-wrapper-14">CXOs &amp; Leaders</span>
          <span className="text-wrapper-15"> — <br />access real-time strategic insights without depending on analyst teams.<br /><br /></span>
          <span className="text-wrapper-14">Key Decision-Makers</span>
          <span className="text-wrapper-15"> — <br />act fast on data that's clear, contextual, and timely.</span>
        </p>
        <div className="text-wrapper-17">Lighting fast results</div>
        <p className="text-wrapper-18">Get instant responses to your queries with our optimized AI engine built for performance</p>
        <p className="end-customers">
          <span className="text-wrapper-14">End Customers</span>
          <span className="text-wrapper-15"> — <br />embedded as a natural-language chat agent for self-service insights.<br /><br /></span>
          <span className="text-wrapper-14">Product Teams</span>
          <span className="text-wrapper-15"> — <br />create quick dashboards for user-facing data without complex tooling.</span>
        </p>
        <div className="text-wrapper-19">Enterprise Security</div>
        <p className="text-wrapper-20">Enterprise-grade security ensures your data and queries remain private and protected</p>
        <div className="text-wrapper-21">Intelligent Insights</div>
        <p className="text-wrapper-22">Discover patterns and insights you never knew existed in your data</p>
        <div className="ellipse-2"></div>
        <div className="ellipse-3"></div>
        <div className="ellipse-4"></div>
        <img className="lightning-svgrepo" src="/images/lightning-svgrepo-com-1.svg" />
        <div className="ellipse-5"></div>
        <img className="security-safe" src="/images/security-safe-svgrepo-com-1.svg" />
        <img className="insights-svgrepo-com" src="/images/insights-svgrepo-com-1.svg" />
        <img className="processor-svgrepo" src="/images/processor-svgrepo-com-1.svg" />
        <img className="luke-jones" src="/images/luke-jones-jceeim963om-unsplash-1.png" />
        <img className="luke-jones-2" src="/images/luke-jones-jceeim963om-unsplash-2.png" />
        <div className="rectangle-13"></div>
        <div className="rectangle-14"></div>
        <div className="text-wrapper-23">What Sets unQuery Apart?</div>
        <div className="text-wrapper-24">Watch unQuery Work</div>
        <p className="text-wrapper-25">Discover the intelligent architecture that powers lightning- fast query processing</p>
        <p className="text-wrapper-26">Watch how easy it is to get insights from your data in real-time</p>
        <p className="text-wrapper-27">Modern Data Needs a Modern Engine.</p>
        <p className="text-wrapper-28">Your Data Stays Home. Always.</p>
        <p className="text-wrapper-29">No Rip and Replace. Just Plug and Play.</p>
        <div className="text-wrapper-30">Beyond Prompts. Into Precision.</div>
        <div className="text-wrapper-31">Your App. Our Intelligence.</div>
        <p className="text-wrapper-32">unQuery is purpose-built for today's analytics stack — Druid, ClickHouse, Pinot, Iceberg, Hudi, Delta Lake, DuckDB — not yesterday's databases.</p>
        <p className="text-wrapper-33">unQuery uses only metadata. Queries execute in your environment — keeping your data private and compliant, by default.</p>
        <p className="text-wrapper-34">unQuery works with Superset, Metabase, and more — enhancing what you already use.</p>
        <p className="text-wrapper-35">Our architecture doesn't just talk to an LLM. It understands your data, captures intent, and delivers guaranteed correct results.</p>
        <p className="text-wrapper-36">Embed unQuery agents with ease. Designed for private models, tailored workflows, and full enterprise flexibility.</p>
        <div className="ellipse-6"></div>
        <div className="ellipse-7"></div>
        <div className="text-wrapper-37">1</div>
        <div className="text-wrapper-38">2</div>
        <div className="ellipse-8"></div>
        <div className="ellipse-9"></div>
        <div className="text-wrapper-39">3</div>
        <div className="ellipse-10"></div>
        <div className="text-wrapper-40">5</div>
        <div className="text-wrapper-41">4</div>
        <img className="rectangle-15" src="/images/rectangle-11.svg" />
        <img className="rectangle-16" src="/images/rectangle-13.svg" />
        <button onClick={() => window.open('https://sandbox.unquery.ai/login', '_blank')} className="text-wrapper-42">Launch unQuery Free<img className="arrow-right-2" src="/images/arrow-right.svg" /></button>
        <button onClick={() => window.open('https://sandbox.unquery.ai/login', '_blank')} className="text-wrapper-43">Get Started for Free<img className="arrow-right-3" src="/images/arrow-right.svg" /></button>
        <div className="ellipse-11"></div>
        <div className="ellipse-12"></div>
        <div className="ellipse-13"></div>
        <div className="ellipse-14"></div>
        <div className="ellipse-15"></div>
        <div className="ellipse-16"></div>
        <div className="text-wrapper-44">For B2C Platforms:</div>
        <iframe className="element" src="https://www.youtube.com/embed/pTKjp3lKKwQ" title="unQuery Product Demo" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        <p className="text-wrapper-45">Ready to Experience the Future of Data Querying?</p>
        <p className="text-wrapper-46">Start your free trial today and see why leading companies trust unQuery</p>
        <button onClick={() => window.open('https://sandbox.unquery.ai/login', '_blank')} className="text-wrapper-47">Try Free<img className="arrow-right-4" src="/images/arrow-right.svg" /></button>
        <button className="text-wrapper-48" onClick={openContactModal}>Schedule a Demo</button>

        <div id="contact" className="contact-section" ref={contactRef}>
          <h2 className="contact-title">Lets Connect</h2>
          <p className="contact-subtitle">Want to know more about how unQuery can help your business?</p>
          <form className="contact-form" onSubmit={submitContactForm}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>

        <footer className="site-footer">2025 © All rights reserved by Sanketika Consulting.</footer>
      </div>

      <div id="toast" className="toast-notification">
        <button className="toast-close" onClick={closeToast}>&times;</button>
        <div className="toast-content">
          <h4>Message Sent!</h4>
          <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
        </div>
      </div>
    </div>
  )
}

export default App

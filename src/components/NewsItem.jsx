import img1 from '../assets/img.jpeg'
const NewsItem = ({ title, description, src, url }) => {
    return (
        <div class="card bg-dark text-light mb-3 my-3 mx-3" style={{ maxWidth: "22rem",borderRadius:"20px", overflow:'hidden', display:'inline-block',verticalAlign:'top' }}>
            <img src={src ? src : img1} class="card-img-top" style={{height: '200px', width: '100%', objectFit: 'cover',display:'block',borderRadius:'20px'}} alt="Breaking news" />
            <div class="card-body">
                <h5 class="card-title">{title}</h5>
                <p class="card-text">{description ? description : "This is breaking news"}</p>
                <a href={url} target='_blank' class="btn btn-primary">Read more</a>
            </div>
        </div>
    )
}

export default NewsItem

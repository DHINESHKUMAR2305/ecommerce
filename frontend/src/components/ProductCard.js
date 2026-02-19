import { Link } from "react-router-dom"

const productcard = ({productt})=>
{
    
    return(
        <div className="col-sm-12 col-md-6 col-lg-3 my-3">
                <div className="card p-3 rounded">
                    <img
                    className="card-img-top mx-auto"
                    src={productt.images[0].image}
                    />
                    <div className="card-body d-flex flex-column">
                    <h5 className="card-title">
                        <Link to={"/product/"+productt._id}>{productt.name}</Link>
                    </h5>
                    <div className="ratings mt-auto">
                        <div className="rating-outer">
                        <div className="rating-inner" style={{width:`${(productt.ratings/5)*100}%`}}></div>
                        </div>
                    </div>
                    <p className="card-text">${productt.price}</p>
                    <Link to={"/product/"+productt._id} id="view_btn" className="btn btn-block">View Details</Link>
                    </div>
                </div>
            </div>

    )
}

export default productcard
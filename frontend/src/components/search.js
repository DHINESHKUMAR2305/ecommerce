import { useState } from "react"
import {useNavigate} from 'react-router-dom'

const Search = ()=>
{   

    const navigator = useNavigate()

    const [keyword,setKeyword] = useState("")

    const searchhandler =()=>
    {
        navigator("/search?keyword="+keyword)
    }

    return(
        <div className="input-group">
                    <input
                        type="text"
                        id="search_field"
                        className="form-control"
                        value={keyword}
                        onChange={(e)=>setKeyword(e.target.value)}
                        onBlur={searchhandler}
                        placeholder="Enter Product Name ..."
                    />
                    <div className="input-group-append">
                        <button id="search_btn" className="btn" onClick={searchhandler}>
                            <i className="fa fa-search" aria-hidden="true"></i>
                        </button>
                    </div>
        </div>
    )
}

export default Search
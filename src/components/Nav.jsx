import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Nav = () => {   
       const links=[
        {url:'/', name:'Users'},
        {url:'/about', name:'Post'},
        {url:'/cars', name:'Todos'},
    ]
  return (
    <>
    <nav className="nav">
        <div className="container">
            <div className="nav_box">
                <Link to='/' className='nav_logo'>Logo</Link>
                <ul className="nav_list">
                    {links.map((link,i)=>(
                        <li key={i}>
                            <NavLink className='nav_link' to={link.url}> {link.name} </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </nav>
    </>
  )
}

export default Nav
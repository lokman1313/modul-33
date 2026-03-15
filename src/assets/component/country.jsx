import React, { use, useState } from 'react';
import SingelContry from './singelContry';
import './countrys.css'

const Country = ({contrys}) => {
    const [visitedCountry,setVisitedCountry]=useState([]);
    const handelVisitedCountry=(country)=>{
        const newVisitedCountry=[...visitedCountry,country]
        setVisitedCountry(newVisitedCountry)
    }

    
    const [visitedFlag,setVisitedFlag]=useState([])
    const handelFlag =(flag)=>{
        const newVisitedFlag=[...visitedFlag,flag];
        setVisitedFlag(newVisitedFlag);
    }

    const contryData=use(contrys);
    const contry=contryData.countries;
    // console.log(contry)
    return (
        <div>
            <h1>There is {contry.length} countrys :</h1>
            <p>Your Visited Countys : {visitedCountry.length}</p>
            <ol>
                {
                    visitedCountry.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flag'>
                {
                    visitedFlag.map(flag => <img src={flag}></img>)
                }
            </div>
            <div className='countrys'>
            {
                contry.map(country => <SingelContry key={country.ccn3.ccn3}
                     country={country}
                     handelVisitedCountry={handelVisitedCountry}
                     handelFlag={handelFlag}></SingelContry>)
                     
            }
            </div>
        </div>
    );
};

export default Country;
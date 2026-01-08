import React, { useState, useEffect } from 'react'
import NewsItems from './newsItems'
import InfiniteScroll from 'react-infinite-scroll-component';

export default function News(props) {


    const [article, setArticle] = useState([]);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0)


    const fetchData = async () =>{

        const url = `https://newsapi.org/v2/everything?q=tesla&from=2025-12-08&sortBy=publishedAt&apiKey=9f449fd348f147e681f5e45499a0bdf1&page=${page}&pageSize=${props.pageSize}`;

        const response = await fetch(url);

        const data = await response.json();



        setArticle(data.articles)
        setTotalResults(data.totalResults)

    }

        const fetchMoreData = async () =>{

        const url = `https://newsapi.org/v2/everything?q=tesla&from=2025-12-08&sortBy=publishedAt&apiKey=9f449fd348f147e681f5e45499a0bdf1&page=${page}&pageSize=${props.pageSize}`;

        setPage(page + 1)
        const response = await fetch(url);

        const data = await response.json();



        setArticle(article.concat(data.articles))
        setTotalResults(data.totalResults)

    }




    useEffect(()=>{

        fetchData();
    })



    return (
        <InfiniteScroll
        dataLength={article.length}
        next={fetchData}
        hasMore={article.length !== totalResults}
        >
        
        <>

            <h1 className="text-center">Top News</h1>
            <div className='container'>
                <div className="row">
                    
                        {article.map((element)=>{
                            return <div className='col-md-4' key={element.url}>
                                    <NewsItems title = {element.title ? element.title : " "} description = {element.description} imageUrl = {element.urlToImage} author = {element.author} date = {element.publishedAt} source = {element.url}/>
                                    </div>

                        })}
                    
                </div>
                
            </div>
        </>
        </InfiniteScroll>
    )
}

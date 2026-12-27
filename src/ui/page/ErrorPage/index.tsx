import TopNavBar from "../../component/TopNavBar.tsx";

export default function ErrorPage(){
    return(
        <>
        <TopNavBar/>
        <div className="d-flex justify-content-center align-items-center"
             style ={{height:"90vh"}}>
            <img src={"https://support.heberjahiz.com/hc/article_attachments/21013076295570"}
                alt = "Error"/>
        </div>

        </>
    )
}
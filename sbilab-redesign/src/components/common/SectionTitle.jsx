import "./SectionTitle.css";

export default function SectionTitle({

subtitle,

title,

description

}){

return(

<div className="sectionTitle">

<span>{subtitle}</span>

<h2>{title}</h2>

<p>{description}</p>

</div>

);

}
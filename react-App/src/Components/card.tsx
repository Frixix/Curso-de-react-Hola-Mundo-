import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

function Card({ children }: CardProps) {
  return (
    <div className="card" style={{ width: "350px" }}>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

export default Card;


interface CardBodyProps {
  title: string;
  text?: string;
}

export function CardBody({ title, text }: CardBodyProps) {
  return (
    <>
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{text}</p>
      <a href="#" className="btn btn-primary">Go somewhere</a>
    </>
  );
}
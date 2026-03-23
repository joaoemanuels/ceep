import { Component } from "react";
import NotasCard from "./NotasCard";

import "./notas-list.styles.css";

class NotasList extends Component {
	render() {
		return (
			<ul className="list-notas">
				{Array.of("Trabalho", "Trabalho", "Estudos").map((categoria, index) => {
					return (
						<li className="list-notas_item" key={index}>
							<div>{categoria}</div>
							<NotasCard />
						</li>
					);
				})}
			</ul>
		);
	}
}

export default NotasList;

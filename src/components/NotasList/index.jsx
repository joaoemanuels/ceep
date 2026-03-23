import { Component } from "react";
import NotasCard from "./NotasCard";

import "./notas-list.styles.css";

class NotasList extends Component {
	render() {
		return (
			<ul className="list-notas">
				{this.props.notas.map((nota, index) => {
					return (
						<li className="list-notas_item" key={index}>
							<NotasCard titulo={nota.titulo} text={nota.texto} />
						</li>
					);
				})}
			</ul>
		);
	}
}

export default NotasList;

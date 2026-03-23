import React, { Component } from "react";
import NotasList from "./components/NotasList";
import NotasForm from "./components/NotasForm";

import "./app.styles.css";
class App extends Component {
	constructor() {
		super();
		this.state = {
			notas: [],
		};
	}

	criarNota(titulo, texto) {
		const novaNota = { titulo, texto };
		const novoArrayNotas = [...this.state.notas, novaNota];
		const novoEstado = {
			notas: novoArrayNotas,
		};
		this.setState(novoEstado);
	}
	render() {
		return (
			<section className="conteudo">
				<NotasForm criarNota={this.criarNota.bind(this)} />

				<NotasList notas={this.state.notas} />
			</section>
		);
	}
}
export default App;

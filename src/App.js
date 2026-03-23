import React, { Component } from "react";
import NotasList from "./components/NotasList";
import NotasForm from "./components/NotasForm";

import "./app.styles.css";
class App extends Component {
	render() {
		return (
			<section className="conteudo">
				<NotasForm />

				<NotasList />
			</section>
		);
	}
}
export default App;

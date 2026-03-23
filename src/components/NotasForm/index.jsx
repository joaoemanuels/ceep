import React, { Component } from "react";

class NotasForm extends Component {
	render() {
		return (
			<form>
				<input type="text" placeholder="Titulo" />
        
				<textarea placeholder="Escreva sua nota " />

				<button type="submit">Criar nota </button>
			</form>
		);
	}
}

export default NotasForm;

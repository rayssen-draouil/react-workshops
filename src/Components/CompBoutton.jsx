import { Component } from 'react';
class CompBoutton extends Component {
    state = {  value :0}
    handleClick = () => {
        this.setState({
            value:this.state.value+1
        });
    }
    render() { 
        return (
            <>
                <input type="button" onClick={this.handleClick} value="Cliquez ici" />
                <h2>Valeur: {this.state.value}</h2>
            </>
          );
    }
}
 
export default CompBoutton;
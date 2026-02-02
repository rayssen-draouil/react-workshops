import { Component } from 'react';
class CompClass extends Component {
    state = { chaine : "26" }
    render() { 
        return ( 
            <>
                <h1> fc {this.state.chaine}</h1>
            </>
         );
    }
}
 
export default CompClass;
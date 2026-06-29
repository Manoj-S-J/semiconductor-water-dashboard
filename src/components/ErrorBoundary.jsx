import React from 'react'

export default class ErrorBoundary extends React.Component{
  constructor(props){
    super(props)
    this.state = {error:null, info:null}
  }

  static getDerivedStateFromError(error){
    return {error}
  }

  componentDidCatch(error, info){
    this.setState({error, info})
    // also log to console
    console.error('ErrorBoundary caught:', error, info)
  }

  render(){
    if(this.state.error){
      return (
        <div style={{padding:24}}>
          <div style={{background:'#fff',border:'1px solid rgba(15,23,42,0.08)',borderRadius:12,padding:18,boxShadow:'0 12px 30px rgba(15,23,42,0.08)'}}>
            <h3 style={{margin:0,color:'#0F172A'}}>An error occurred while loading this page</h3>
            <p style={{color:'#334155'}}>{this.state.error && this.state.error.message}</p>
            <details style={{whiteSpace:'pre-wrap',color:'#64748B'}}>
              {this.state.info && this.state.info.componentStack}
            </details>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

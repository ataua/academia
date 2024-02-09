const fullName = ( firstName?: string, lastName?: string ) => `${ firstName && firstName[ 0 ].toUpperCase() }${ firstName && firstName.slice( 1 ) } ${ lastName && lastName[ 0 ].toUpperCase() }${ lastName && lastName.slice( 1 ) }`
export default fullName

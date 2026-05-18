class user {
    constructor( id,name , kind) {
        this.id=id;
        this.name = name;
        this.kind=kind ;
        this.isBorrowed=false ;

    }
}
module.exports = user;
import { Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class User {

    @PrimaryGeneratedColumn()//unqiue and auto incrrement
    id: number

     

}

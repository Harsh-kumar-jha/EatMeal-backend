import {
  Entity,
  Column,
  Index,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { BaseEntity } from "./Base.entity";
import { EntitiesName, UserRole } from "../../utils";

@Entity({ name: EntitiesName.USER })
export class User extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 150 })
  email!: string;

  @Column({ type: "varchar", select: false })
  password!: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.USER,
  })
  role!: UserRole;



  // @ManyToOne(() => Company, { nullable: true })
  // @JoinColumn({ name: "company_id" })
  // company?: Company;

  // @Column({ type: "int", nullable: true })
  // companyId?: number;

  // @ManyToOne(() => Vendor, { nullable: true })
  // @JoinColumn({ name: "vendor_id" })
  // vendor?: Vendor;

  // @Column({ type: "int", nullable: true })
  // vendorId?: number;

  // @ManyToOne(() => MealReview, { nullable: true })
  // @JoinColumn({ name: "meal_review_id" })
  // mealReview?: MealReview;

  // @Column({ type: "int", nullable: true })
  // mealReviewId?: number;
}

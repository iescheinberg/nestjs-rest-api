import { Column, Entity, ManyToOne } from 'typeorm';
import { ACCES_LEVEL } from '../../constants/roles';
import { BaseEntity } from '../../config/base.entity';
import { UsersEntity } from './users.entity';
import { ProjectEntity } from '../../projects/entities/projects.entity';

@Entity({ name: 'users_projects' })
export class UsersProjectsEntity extends BaseEntity {
  @Column({ type: 'enum', enum: ACCES_LEVEL })
  accessLevel!: ACCES_LEVEL;

  @ManyToOne(() => UsersEntity, (user) => user.projectsIncludes)
  user!: UsersEntity;

  @ManyToOne(() => ProjectEntity, (project) => project.userIncludes)
  project!: ProjectEntity;
}

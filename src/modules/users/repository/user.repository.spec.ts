import { UserRepository } from './user.repository';
import { Repository } from 'typeorm';

describe('UserRepository', () => {
  it('should be defined', () => {
    // Creamos un "falso" repositorio para que TypeScript no se queje
    const mockRepo = {} as Repository<any>;
    expect(new UserRepository(mockRepo)).toBeDefined();
  });
});

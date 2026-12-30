import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let controller: TasksController;

  // A fake service, so we only test the controller here.
  const service = { findAll: vi.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [{ provide: TasksService, useValue: service }],
    }).compile();

    controller = module.get(TasksController);
  });

  it('returns the tasks of the logged-in user', async () => {
    service.findAll.mockResolvedValue([{ id: '1', title: 'Belajar' }]);
    const req = { user: { id: 'user-1', email: 'a@example.com' } };
    expect(await controller.findAll(req)).toHaveLength(1);
    expect(service.findAll).toHaveBeenCalledWith('user-1');
  });
});

import { Enemy } from "./models";
import {
  BaseTower,
  BuildQueue,
  CannonTower,
  IceTower,
  MagicTower,
} from "./tower-types";

export class MapManager {
  private towers: BaseTower[] = [];
  private buildQueue = new BuildQueue<Enemy>();

  public placeTower(tower: BaseTower): string {
    this.towers.push(tower);

    return `Tower "${tower.name}" (ID: ${tower.id}) placed on the map.`;
  }

  public addEnemyToQueue(enemy: Enemy): string {
    this.buildQueue.enqueue(enemy);
    return `Enemy "${enemy.name}" (ID: ${enemy.id}) added to the wave queue.`;
  }

  public assignTarget(towerId: number, enemyId: number): string {
    const foundTower = this.towers.find((tower) => tower.id === towerId);
    if (!foundTower) return `ERROR: Tower with ID ${towerId} not found.`;

    const foundEnemy = this.buildQueue.dequeue(enemyId);
    if (!foundEnemy)
      return `ERROR: Enemy with ID ${enemyId} not found in the queue.`;

    foundTower.targets.push(foundEnemy);
    return `Enemy "${foundEnemy.name}" assigned to tower "${foundTower.name}".`;
  }

  public listAllTowers(): string[] {
    let result = ["--- Map Defense Status ---"];

    function calculateSpecificDetail(tower: BaseTower) {
      if (tower instanceof IceTower) return `Freeze: ${tower.freeze}`;
      if (tower instanceof MagicTower) return `SpellPower: ${tower.spellPower}`;
      if (tower instanceof CannonTower) return `Power: ${tower.power}`;
    }

    this.towers.forEach((tower) => {
      result.push(
        `[${tower.type}] ${tower.name} (Level: ${tower.level}, ${calculateSpecificDetail(tower)}) - Range: ${tower.calculateRange()}`,
      );
    });

    result.push("--------------------------");
    return result;
  }
}

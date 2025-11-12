<?php

namespace App\Repository;

use App\Entity\StockMovement;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<StockMovement>
 *
 * @method StockMovement|null find($id, $lockMode = null, $lockVersion = null)
 * @method StockMovement|null findOneBy(array $criteria, array $orderBy = null)
 * @method StockMovement[]    findAll()
 * @method StockMovement[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class StockMovementRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, StockMovement::class);
    }

    public function save(StockMovement $entity, bool $flush = false): void
    {
        $this->getEntityManager()->persist($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(StockMovement $entity, bool $flush = false): void
    {
        $this->getEntityManager()->remove($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    /**
     * @return StockMovement[] Returns an array of StockMovement objects for a specific product
     */
    public function findByProduct(int $productId): array
    {
        return $this->createQueryBuilder('sm')
            ->andWhere('sm.product = :productId')
            ->setParameter('productId', $productId)
            ->orderBy('sm.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * @return StockMovement[] Returns an array of StockMovement objects ordered by date
     */
    public function findAllOrderedByDate(): array
    {
        return $this->createQueryBuilder('sm')
            ->orderBy('sm.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * @return StockMovement[] Returns an array of StockMovement objects by type
     */
    public function findByType(string $type): array
    {
        return $this->createQueryBuilder('sm')
            ->andWhere('sm.type = :type')
            ->setParameter('type', $type)
            ->orderBy('sm.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * @return StockMovement[] Returns an array of StockMovement objects within a date range
     */
    public function findByDateRange(\DateTime $startDate, \DateTime $endDate): array
    {
        return $this->createQueryBuilder('sm')
            ->andWhere('sm.createdAt >= :startDate')
            ->andWhere('sm.createdAt <= :endDate')
            ->setParameter('startDate', $startDate)
            ->setParameter('endDate', $endDate)
            ->orderBy('sm.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * @return StockMovement[] Returns an array of StockMovement objects with product information
     */
    public function findAllWithProduct(): array
    {
        return $this->createQueryBuilder('sm')
            ->leftJoin('sm.product', 'p')
            ->addSelect('p')
            ->orderBy('sm.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }
} 
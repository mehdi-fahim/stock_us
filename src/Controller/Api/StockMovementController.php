<?php

namespace App\Controller\Api;

use App\Entity\Product;
use App\Entity\StockMovement;
use App\Repository\ProductRepository;
use App\Repository\StockMovementRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/stock-movements')]
class StockMovementController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private StockMovementRepository $stockMovementRepository,
        private ProductRepository $productRepository,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'api_stock_movements_index', methods: ['GET'])]
    public function index(Request $request): JsonResponse
    {
        $productId = $request->query->get('productId');
        $type = $request->query->get('type');

        if ($productId) {
            $movements = $this->stockMovementRepository->findByProduct($productId);
        } elseif ($type) {
            $movements = $this->stockMovementRepository->findByType($type);
        } else {
            $movements = $this->stockMovementRepository->findAllOrderedByDate();
        }

        $data = [];
        foreach ($movements as $movement) {
            $data[] = [
                'id' => $movement->getId(),
                'type' => $movement->getType(),
                'quantity' => $movement->getQuantity(),
                'quantityChange' => $movement->getQuantityChange(),
                'unitPrice' => $movement->getUnitPrice(),
                'comment' => $movement->getComment(),
                'createdAt' => $movement->getCreatedAt()->format('Y-m-d H:i:s'),
                'product' => [
                    'id' => $movement->getProduct()->getId(),
                    'name' => $movement->getProduct()->getName(),
                    'reference' => $movement->getProduct()->getReference(),
                ]
            ];
        }

        return $this->json([
            'success' => true,
            'data' => $data
        ]);
    }

    #[Route('/{id}', name: 'api_stock_movements_show', methods: ['GET'])]
    public function show(StockMovement $movement): JsonResponse
    {
        $data = [
            'id' => $movement->getId(),
            'type' => $movement->getType(),
            'quantity' => $movement->getQuantity(),
            'quantityChange' => $movement->getQuantityChange(),
            'unitPrice' => $movement->getUnitPrice(),
            'comment' => $movement->getComment(),
            'createdAt' => $movement->getCreatedAt()->format('Y-m-d H:i:s'),
            'product' => [
                'id' => $movement->getProduct()->getId(),
                'name' => $movement->getProduct()->getName(),
                'reference' => $movement->getProduct()->getReference(),
            ]
        ];

        return $this->json([
            'success' => true,
            'data' => $data
        ]);
    }

    #[Route('', name: 'api_stock_movements_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $product = $this->productRepository->find($data['productId'] ?? 0);
        if (!$product) {
            return $this->json([
                'success' => false,
                'errors' => ['Produit non trouvé']
            ], Response::HTTP_BAD_REQUEST);
        }

        $movement = new StockMovement();
        $movement->setType($data['type'] ?? 'in');
        $movement->setQuantity($data['quantity'] ?? 0);
        $movement->setComment($data['comment'] ?? null);
        $movement->setUnitPrice($data['unitPrice'] ?? $product->getUnitPrice());
        $movement->setCreatedAt(new \DateTime());
        $movement->setProduct($product);

        $errors = $this->validator->validate($movement);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }

            return $this->json([
                'success' => false,
                'errors' => $errorMessages
            ], Response::HTTP_BAD_REQUEST);
        }

        // Mettre à jour la quantité du produit
        $product->updateQuantity($movement->getQuantityChange());

        $this->entityManager->persist($movement);
        $this->entityManager->flush();

        return $this->json([
            'success' => true,
            'data' => [
                'id' => $movement->getId(),
                'type' => $movement->getType(),
                'quantity' => $movement->getQuantity(),
                'quantityChange' => $movement->getQuantityChange(),
                'comment' => $movement->getComment(),
                'createdAt' => $movement->getCreatedAt()->format('Y-m-d H:i:s'),
                'product' => [
                    'id' => $product->getId(),
                    'name' => $product->getName(),
                    'reference' => $product->getReference(),
                    'quantity' => $product->getQuantity(),
                    'isLowStock' => $product->isLowStock(),
                ]
            ]
        ], Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'api_stock_movements_delete', methods: ['DELETE'])]
    public function delete(StockMovement $movement): JsonResponse
    {
        // Annuler l'effet du mouvement sur le stock
        $product = $movement->getProduct();
        $product->updateQuantity(-$movement->getQuantityChange());

        $this->entityManager->remove($movement);
        $this->entityManager->flush();

        return $this->json([
            'success' => true,
            'message' => 'Mouvement supprimé avec succès'
        ]);
    }
} 
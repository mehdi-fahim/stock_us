<?php

namespace App\Controller\Api;

use App\Entity\Product;
use App\Repository\ProductRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/products')]
class ProductController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private ProductRepository $productRepository,
        private SerializerInterface $serializer,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'api_products_index', methods: ['GET'])]
    public function index(Request $request): JsonResponse
    {
        $search = $request->query->get('search');
        $category = $request->query->get('category');
        $orderBy = $request->query->get('orderBy', 'name');

        if ($search) {
            $products = $this->productRepository->searchByName($search);
        } elseif ($category) {
            $products = $this->productRepository->findByCategory($category);
        } elseif ($orderBy === 'stock') {
            $products = $this->productRepository->findAllOrderedByStock();
        } else {
            $products = $this->productRepository->findAll();
        }

        $data = [];
        foreach ($products as $product) {
            $data[] = [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'reference' => $product->getReference(),
                'quantity' => $product->getQuantity(),
                'alertThreshold' => $product->getAlertThreshold(),
                'category' => $product->getCategory(),
                'unitPrice' => $product->getUnitPrice(),
                'isLowStock' => $product->isLowStock(),
                'createdAt' => $product->getCreatedAt()->format('Y-m-d H:i:s'),
                'updatedAt' => $product->getUpdatedAt()->format('Y-m-d H:i:s'),
            ];
        }

        return $this->json([
            'success' => true,
            'data' => $data
        ]);
    }

    #[Route('/low-stock', name: 'api_products_low_stock', methods: ['GET'])]
    public function lowStock(): JsonResponse
    {
        $products = $this->productRepository->findLowStockProducts();

        $data = [];
        foreach ($products as $product) {
            $data[] = [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'reference' => $product->getReference(),
                'quantity' => $product->getQuantity(),
                'alertThreshold' => $product->getAlertThreshold(),
                'category' => $product->getCategory(),
                'unitPrice' => $product->getUnitPrice(),
            ];
        }

        return $this->json([
            'success' => true,
            'data' => $data
        ]);
    }

    #[Route('/categories', name: 'api_products_categories', methods: ['GET'])]
    public function categories(): JsonResponse
    {
        $categories = $this->productRepository->findAllCategories();

        return $this->json([
            'success' => true,
            'data' => $categories
        ]);
    }

    #[Route('/{id}', name: 'api_products_show', methods: ['GET'])]
    public function show(Product $product): JsonResponse
    {
        $data = [
            'id' => $product->getId(),
            'name' => $product->getName(),
            'reference' => $product->getReference(),
            'quantity' => $product->getQuantity(),
            'alertThreshold' => $product->getAlertThreshold(),
            'category' => $product->getCategory(),
            'isLowStock' => $product->isLowStock(),
            'createdAt' => $product->getCreatedAt()->format('Y-m-d H:i:s'),
            'updatedAt' => $product->getUpdatedAt()->format('Y-m-d H:i:s'),
        ];

        return $this->json([
            'success' => true,
            'data' => [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'reference' => $product->getReference(),
                'quantity' => $product->getQuantity(),
                'alertThreshold' => $product->getAlertThreshold(),
                'category' => $product->getCategory(),
                'unitPrice' => $product->getUnitPrice(),
                'isLowStock' => $product->isLowStock(),
                'createdAt' => $product->getCreatedAt()->format('Y-m-d H:i:s'),
                'updatedAt' => $product->getUpdatedAt()->format('Y-m-d H:i:s'),
            ]
        ]);
    }

    #[Route('', name: 'api_products_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $product = new Product();
        $product->setName($data['name'] ?? '');
        $product->setReference($data['reference'] ?? '');
        $product->setQuantity($data['quantity'] ?? 0);
        $product->setAlertThreshold($data['alertThreshold'] ?? 0);
        $product->setCategory($data['category'] ?? null);
        $product->setUnitPrice($data['unitPrice'] ?? null);
        
        // S'assurer que les dates sont définies
        $now = new \DateTime();
        $product->setCreatedAt($now);
        $product->setUpdatedAt($now);

        $errors = $this->validator->validate($product);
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

        $this->entityManager->persist($product);
        $this->entityManager->flush();

        return $this->json([
            'success' => true,
            'data' => [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'reference' => $product->getReference(),
                'quantity' => $product->getQuantity(),
                'alertThreshold' => $product->getAlertThreshold(),
                'category' => $product->getCategory(),
                'isLowStock' => $product->isLowStock(),
                'createdAt' => $product->getCreatedAt()->format('Y-m-d H:i:s'),
                'updatedAt' => $product->getUpdatedAt()->format('Y-m-d H:i:s'),
            ]
        ], Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'api_products_update', methods: ['PUT'])]
    public function update(Request $request, Product $product): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if (isset($data['name'])) {
            $product->setName($data['name']);
        }
        if (isset($data['reference'])) {
            $product->setReference($data['reference']);
        }
        if (isset($data['quantity'])) {
            $product->setQuantity($data['quantity'] ?? $product->getQuantity());
        }
        if (isset($data['alertThreshold'])) {
            $product->setAlertThreshold($data['alertThreshold'] ?? $product->getAlertThreshold());
        }
        if (isset($data['category'])) {
            $product->setCategory($data['category'] ?? $product->getCategory());
        }
        if (isset($data['unitPrice'])) {
            $product->setUnitPrice($data['unitPrice'] ?? $product->getUnitPrice());
        }

        $product->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($product);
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

        $this->entityManager->flush();

        return $this->json([
            'success' => true,
            'data' => [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'reference' => $product->getReference(),
                'quantity' => $product->getQuantity(),
                'alertThreshold' => $product->getAlertThreshold(),
                'category' => $product->getCategory(),
                'isLowStock' => $product->isLowStock(),
                'createdAt' => $product->getCreatedAt()->format('Y-m-d H:i:s'),
                'updatedAt' => $product->getUpdatedAt()->format('Y-m-d H:i:s'),
            ]
        ]);
    }

    #[Route('/{id}', name: 'api_products_delete', methods: ['DELETE'])]
    public function delete(Product $product): JsonResponse
    {
        $this->entityManager->remove($product);
        $this->entityManager->flush();

        return $this->json([
            'success' => true,
            'message' => 'Produit supprimé avec succès'
        ]);
    }
} 
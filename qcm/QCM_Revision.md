# QCM de Révision — Examen

## Thème 1 : CRISP-DM

**1. Que signifie l'acronyme CRISP-DM ?**
- [ ] A. Cross-Industry Systematic Process for Decision Making
- [ ] B. Cross-Industry Standard Process for Data Mining
- [ ] C. Central Repository for Integrated Statistical and Data Mining
- [ ] D. Common Research and Integration System for Data Management

**2. En quelle année CRISP-DM a-t-il été publié et par qui a-t-il été développé ?**
- [ ] A. 1996 par Osama Fayyad
- [ ] B. 1999 par IBM
- [ ] C. 2001 par SAS
- [ ] D. 1995 par SPSS

**3. Quelle est la première phase de CRISP-DM ?**
- [ ] A. Data Preparation
- [ ] B. Data Understanding
- [ ] C. Business Understanding
- [ ] D. Modeling

**4. Dans CRISP-DM, après "Modeling", quelle est l'étape suivante ?**
- [ ] A. Deployment
- [ ] B. Data Preparation
- [ ] C. Evaluation
- [ ] D. Business Understanding

**5. Combien y a-t-il de phases dans le cycle CRISP-DM ?**
- [ ] A. 4
- [ ] B. 5
- [ ] C. 6
- [ ] D. 7

**6. Quelle phase de CRISP-DM consiste à nettoyer les données, les recoder et les préparer pour les algorithmes ?**
- [ ] A. Data Understanding
- [ ] B. Data Preparation
- [ ] C. Modeling
- [ ] D. Evaluation

**7. Quel pourcentage de l'effort d'un projet est généralement consacré à la préparation des données ?**
- [ ] A. 10 à 20 %
- [ ] B. 25 à 40 %
- [ ] C. 50 à 80 %
- [ ] D. 90 à 95 %

**8. Quelle est la différence principale entre CRISP-DM et les modèles KDD/SEMMA ?**
- [ ] A. CRISP-DM a plus d'étapes
- [ ] B. Les transitions entre les étapes peuvent être inversées (nature cyclique)
- [ ] C. CRISP-DM est spécifique au deep learning
- [ ] D. Il n'y a aucune différence

**9. Quelle autre méthodologie est citée dans le cours comme alternative à CRISP-DM ?**
- [ ] A. Waterfall
- [ ] B. Agile
- [ ] C. SEMMA et KDD
- [ ] D. PMP

**10. Que signifie l'acronyme SEMMA ?**
- [ ] A. Sample, Explore, Modify, Model, Assess
- [ ] B. Select, Extract, Merge, Model, Analyze
- [ ] C. Sample, Evaluate, Modify, Model, Assess
- [ ] D. Segment, Explore, Modify, Merge, Analyze

**11. Dans la phase "Business Understanding", quelle est la première tâche à réaliser ?**
- [ ] A. Collecter les données
- [ ] B. Déterminer les objectifs métier
- [ ] C. Choisir les algorithmes
- [ ] D. Nettoyer les données

**12. Lors de la phase de déploiement, combien de tâches principales sont identifiées ?**
- [ ] A. 2
- [ ] B. 3
- [ ] C. 4
- [ ] D. 5

**13. Quelle faiblesse de CRISP-DM est mentionnée dans le cours ?**
- [ ] A. Il est trop complexe à comprendre
- [ ] B. Il n'est pas un cadre de coordination d'équipe
- [ ] C. Il ne fonctionne qu'avec Python
- [ ] D. Il nécessite des données non structurées

**14. Selon le cours, avec quelle méthodologie agile peut-on combiner CRISP-DM ?**
- [ ] A. Kanban
- [ ] B. Extreme Programming
- [ ] C. Scrum
- [ ] D. Lean

**15. Qui a proposé la méthode KDD en 1996 ?**
- [ ] A. IBM
- [ ] B. Osama Fayyad
- [ ] C. SAS
- [ ] D. John Rollins

---

## Thème 2 : NumPy

**5. Quelle commande crée un tableau NumPy 1D contenant les entiers de 0 à 35 ?**
- [ ] A. `np.arange(36)`
- [ ] B. `np.zeros(36)`
- [ ] C. `np.linspace(0,35,36)`
- [ ] D. `np.ones(36)`

**6. Comment transformer un vecteur de 36 éléments en une matrice 6×6 ?**
- [ ] A. `matrix = vec.transform(6,6)`
- [ ] B. `matrix = vec.reshape(6,6)`
- [ ] C. `matrix = vec.resize(6,6)`
- [ ] D. `matrix = vec.tomatrix(6,6)`

**7. Que fait `np.sum(matrix, axis=0)` ?**
- [ ] A. Somme chaque ligne
- [ ] B. Somme chaque colonne
- [ ] C. Somme tous les éléments
- [ ] D. Calcule la somme cumulée

**8. Comment remplacer tous les éléments négatifs d'un tableau par 0 ?**
- [ ] A. `vec[vec < 0] = 0`
- [ ] B. `vec.replace(vec < 0, 0)`
- [ ] C. `vec.negatives_to_zero()`
- [ ] D. `vec = abs(vec)`

**9. Que retourne `np.ma.masked_where(vec < 0, vec)` ?**
- [ ] A. Un tableau où les négatifs sont masqués
- [ ] B. Un tableau sans les négatifs
- [ ] C. Une liste des indices négatifs
- [ ] D. Un tableau avec les négatifs remplacés par NaN

**10. Quelle est la formule du Min-Max Scaler (normalisation) avec NumPy ?**
- [ ] A. `(data - min) / (max - min)`
- [ ] B. `(data - mean) / std`
- [ ] C. `(data - max) / (min - max)`
- [ ] D. `data / max`

**11. Que calcule `(X_centered.T @ X_centered) / (n-1)` ?**
- [ ] A. La matrice de corrélation
- [ ] B. La matrice de covariance
- [ ] C. La matrice identité
- [ ] D. La matrice de variance

**12. Pour un réseau de neurones, que fait `np.maximum(0, z)` ?**
- [ ] A. Applique Sigmoid
- [ ] B. Applique Tanh
- [ ] C. Applique ReLU
- [ ] D. Applique Softmax

**13. Quel est le résultat de l'opération `vec_col @ vec_line` si `vec_col` est (9×1) et `vec_line` est (1×9) ?**
- [ ] A. Un scalaire (produit scalaire)
- [ ] B. Une matrice 9×9 (produit externe)
- [ ] C. Un vecteur 9×1
- [ ] D. Une erreur de dimensions

**14. Dans la régression linéaire `y = W^T x + b` avec W et x de taille (3,), comment calculer y ?**
- [ ] A. `(W.T @ x) + b`
- [ ] B. `(W @ x) + b`
- [ ] C. `np.dot(W, x) + b`
- [ ] D. `W * x + b`

**15. Que retourne `np.zeros((8,8))` ?**
- [ ] A. Une matrice 8×8 remplie de 1
- [ ] B. Une matrice 8×8 remplie de 0
- [ ] C. Une matrice 8×8 d'entiers aléatoires
- [ ] D. Une matrice identité 8×8

**16. Quelle fonction de normalisation standardise avec moyenne=0 et écart-type=1 ?**
- [ ] A. `(data - min) / (max - min)`
- [ ] B. `(data - mean) / std`
- [ ] C. `data / sum(data)`
- [ ] D. `log(data)`

---

## Thème 3 : Pandas

**17. Comment charger un fichier CSV avec Pandas ?**
- [ ] A. `pd.load_csv('fichier.csv')`
- [ ] B. `pd.read_csv('fichier.csv')`
- [ ] C. `pd.open_csv('fichier.csv')`
- [ ] D. `pd.import_csv('fichier.csv')`

**18. Que retourne `data.isnull().sum()` ?**
- [ ] A. Le nombre total de valeurs manquantes dans tout le DataFrame
- [ ] B. Le nombre de valeurs manquantes par colonne
- [ ] C. Les lignes avec des valeurs manquantes
- [ ] D. La somme des NaN

**19. Comment supprimer les lignes où la colonne 'age' est NaN ?**
- [ ] A. `data.drop('age', na=True)`
- [ ] B. `data.dropna(axis='age')`
- [ ] C. `data.dropna(subset=['age'], inplace=True)`
- [ ] D. `data.remove_null('age')`

**20. Quelle méthode remplit les valeurs manquantes avec 'Inconnu' ?**
- [ ] A. `data.embark_town.fillna('Inconnu', inplace=True)`
- [ ] B. `data.embark_town.replace(NaN, 'Inconnu')`
- [ ] C. `data.embark_town.fill('Inconnu')`
- [ ] D. `data.embark_town.setna('Inconnu')`

**21. Que fait `data.apply(ma_fonction)` ?**
- [ ] A. Applique une fonction à l'index
- [ ] B. Applique une fonction au nom des colonnes
- [ ] C. Applique une fonction à chaque élément (ou axe) du DataFrame
- [ ] D. Applique une fonction seulement sur les colonnes numériques

**22. Comment filtrer les femmes survivantes en première classe dans le Titanic ?**
- [ ] A. `data.loc[(data.survived==1) & (data.sex=='female') & (data.pclass==1)]`
- [ ] B. `data[(data.survived==1) or (data.sex=='female') or (data.pclass==1)]`
- [ ] C. `data.filter(survived=1, sex='female', pclass=1)`
- [ ] D. `data.where(survived==1 & sex=='female' & pclass==1)`

**23. Comment créer une nouvelle colonne `family_size = sibsp + parch` ?**
- [ ] A. `data['family_size'] = data.sibsp + data.parch`
- [ ] B. `data.new_column('family_size', data.sibsp + data.parch)`
- [ ] C. `data['family_size'] = sum(data.sibsp, data.parch)`
- [ ] D. `data.add_column('family_size', data.sibsp + data.parch)`

**24. Que fait `data.iloc[:10]` ?**
- [ ] A. Sélectionne les 10 dernières lignes
- [ ] B. Sélectionne les 10 premières lignes par index positionnel
- [ ] C. Sélectionne les colonnes 1 à 10
- [ ] D. Sélectionne les lignes 1 à 10

**25. Quelle colonne du dataset Titanic a le plus de valeurs manquantes (688 NaN) ?**
- [ ] A. age
- [ ] B. deck
- [ ] C. embarked
- [ ] D. cabin

---

## Thème 4 : Régression & Visualisation

**26. Quelle bibliothèque est une surcouche haut niveau de Matplotlib ?**
- [ ] A. Plotly
- [ ] B. Seaborn
- [ ] C. Bokeh
- [ ] D. ggplot

**27. Que retourne `df.describe()` ?**
- [ ] A. Le nombre de valeurs manquantes
- [ ] B. Les premières lignes du DataFrame
- [ ] C. Des statistiques descriptives (moyenne, écart-type, min, max, quartiles)
- [ ] D. Un résumé des types de données

**28. Que fait `pd.get_dummies(data, drop_first=True)` ?**
- [ ] A. Supprime les doublons
- [ ] B. Crée des variables indicatrices (one-hot encoding)
- [ ] C. Convertit les colonnes numériques en catégorielles
- [ ] D. Normalise les données

**29. Avec scikit-learn, comment normaliser les données entre 0 et 1 ?**
- [ ] A. `StandardScaler().fit_transform(data)`
- [ ] B. `MinMaxScaler().fit_transform(data)`
- [ ] C. `Normalizer().fit_transform(data)`
- [ ] D. `MaxAbsScaler().fit_transform(data)`

**30. Quel paramètre de `train_test_split` définit la proportion de test ?**
- [ ] A. `train_size`
- [ ] B. `test_size`
- [ ] C. `split_size`
- [ ] D. `val_size`

**31. Quel type de graphique utilise `sns.heatmap()` ?**
- [ ] A. Un histogramme
- [ ] B. Une carte de chaleur (heatmap)
- [ ] C. Un boxplot
- [ ] D. Un pairplot

**32. Que fait `df.duplicated().sum()` ?**
- [ ] A. Compte le nombre de valeurs manquantes
- [ ] B. Compte le nombre de lignes dupliquées
- [ ] C. Calcule la somme des doublons
- [ ] D. Supprime les doublons

**33. Quelle méthode de corrélation est utilisée par défaut dans `df.corr()` ?**
- [ ] A. Spearman
- [ ] B. Kendall
- [ ] C. Pearson
- [ ] D. Point-biserial

**34. En sklearn, quel import correspond à la régression linéaire ?**
- [ ] A. `from sklearn.linear_model import LinearRegression`
- [ ] B. `from sklearn.regression import LinearRegression`
- [ ] C. `from sklearn.model import LinearRegression`
- [ ] D. `from sklearn.linear import LinearRegression`

---

## Corrigé

| Q | Réponse | Q | Réponse | Q | Réponse |
|---|---------|---|---------|---|---------|
| 1 | **B** | 17 | **B** | 33 | **C** |
| 2 | **B** | 18 | **B** | 34 | **A** |
| 3 | **C** | 19 | **C** | | |
| 4 | **C** | 20 | **A** | | |
| 5 | **C** | 21 | **C** | | |
| 6 | **B** | 22 | **A** | | |
| 7 | **C** | 23 | **A** | | |
| 8 | **B** | 24 | **B** | | |
| 9 | **C** | 25 | **B** | | |
| 10 | **A** | 26 | **B** | | |
| 11 | **B** | 27 | **C** | | |
| 12 | **C** | 28 | **B** | | |
| 13 | **B** | 29 | **B** | | |
| 14 | **C** | 30 | **B** | | |
| 15 | **B** | 31 | **B** | | |
| 16 | **B** | 32 | **B** | | |

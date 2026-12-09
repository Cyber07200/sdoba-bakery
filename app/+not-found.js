import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Container from '../components/Container';
import Button from '../components/Button';
import { Body, Heading } from '../components/Typography';

export const generateMetadata = () => seo(pages.notFound);

export default function NotFound() {
  return (
    <Page meta={pages.notFound}>
      <Container style={{ paddingTop: 64, paddingBottom: 80, gap: 16, alignItems: 'flex-start' }}>
        <Heading level={1}>Такой страницы нет</Heading>
        <Body muted>Возможно, её убрали или в адресе опечатка.</Body>
        <Button title="В каталог" href="/catalog" size="lg" />
      </Container>
    </Page>
  );
}
